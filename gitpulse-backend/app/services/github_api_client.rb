require 'net/http'
require 'uri'
require 'json'
require 'openssl'

# Handles all communication with GitHub GraphQL API
class GithubApiClient
  include GithubConstants

  attr_reader :owner, :repo, :token

  def initialize(owner:, repo:, token:)
    @owner = owner
    @repo = repo
    @token = token
    validate_credentials!
  end

  # Fetch all commits within a date range with pagination
  def fetch_commits(from:, to:)
    commits = []
    cursor = nil

    loop do
      response = post_graphql(
        query: commits_query(after: cursor),
        variables: { owner: @owner, name: @repo, from: from, to: to }
      )

      edges = response.dig("data", "repository", "defaultBranchRef", "target", "history", "edges") || []
      commits += edges.map { |e| e["node"] }

      page_info = response.dig("data", "repository", "defaultBranchRef", "target", "history", "pageInfo")
      break unless page_info&.dig("hasNextPage")

      cursor = page_info["endCursor"]
      
      # Safety check to prevent infinite loops
      break if cursor.nil? || commits.size > 10000
    end

    commits
  end

  private

  def validate_credentials!
    raise ArgumentError, "GitHub owner is required" if @owner.blank?
    raise ArgumentError, "GitHub repo is required" if @repo.blank?
    raise ArgumentError, "GitHub token is required" if @token.blank?
  end

  def post_graphql(query:, variables:)
    http = Net::HTTP.new(GITHUB_GRAPHQL_ENDPOINT.host, GITHUB_GRAPHQL_ENDPOINT.port)
    http.use_ssl = true
    http.read_timeout = 30
    http.open_timeout = 10

    # Allow opting-out of SSL verification in local dev only
    if ENV["GITHUB_SSL_VERIFY"]&.downcase == 'false'
      Rails.logger.warn("⚠️  SSL verification is disabled. This should only be used in development!")
      http.verify_mode = OpenSSL::SSL::VERIFY_NONE
    end

    req = Net::HTTP::Post.new(GITHUB_GRAPHQL_ENDPOINT)
    req["Authorization"] = "Bearer #{@token}"
    req["Content-Type"] = "application/json"
    req["User-Agent"] = "GitPulse-Analytics/1.0"
    req.body = { query: query, variables: variables }.to_json

    res = http.request(req)
    
    handle_response(res)
  rescue JSON::ParserError => e
    raise GithubApiError.new(
      "Failed to parse GitHub API response: #{e.message}",
      status_code: res&.code&.to_i,
      response_body: res&.body
    )
  rescue Net::OpenTimeout, Net::ReadTimeout => e
    raise GithubApiError.new(
      "GitHub API request timed out: #{e.message}",
      status_code: 504
    )
  rescue SocketError, Errno::ECONNREFUSED => e
    raise GithubApiError.new(
      "Unable to connect to GitHub API: #{e.message}",
      status_code: 503
    )
  end

  def handle_response(res)
    unless res.is_a?(Net::HTTPSuccess)
      error_message = case res.code.to_i
      when 401
        "Authentication failed. Please check your GitHub token."
      when 403
        "Access forbidden. Check token permissions and rate limits."
      when 404
        "Repository not found: #{@owner}/#{@repo}"
      else
        "GitHub API request failed: #{res.code} #{res.message}"
      end

      raise GithubApiError.new(
        error_message,
        status_code: res.code.to_i,
        response_body: res.body
      )
    end

    parsed = JSON.parse(res.body)
    
    if parsed["errors"]
      error_messages = parsed["errors"].map { |e| e["message"] }.join(", ")
      raise GithubApiError.new(
        "GitHub GraphQL errors: #{error_messages}",
        status_code: res.code.to_i,
        response_body: res.body
      )
    end

    parsed
  end

  def commits_query(after: nil)
    after_clause = after ? ", after: \"#{after}\"" : ""
    <<~GRAPHQL
      query($owner: String!, $name: String!, $from: GitTimestamp!, $to: GitTimestamp!) {
        repository(owner: $owner, name: $name) {
          defaultBranchRef {
            target {
              ... on Commit {
                history(first: #{GITHUB_PAGE_SIZE}, since: $from, until: $to#{after_clause}) {
                  pageInfo {
                    hasNextPage
                    endCursor
                  }
                  edges {
                    node {
                      oid
                      message
                      committedDate
                      author {
                        name
                        email
                        user { login }
                      }
                      additions
                      deletions
                    }
                  }
                }
              }
            }
          }
        }
      }
    GRAPHQL
  end
end

