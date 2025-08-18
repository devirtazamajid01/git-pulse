require 'date'
require 'time'

# Orchestrates GitHub analytics operations using specialized service classes
class GithubAnalyticsService
  include GithubConstants

  def initialize(params)
    @owner = ENV["GITHUB_REPO_OWNER"] || raise(ArgumentError, "GITHUB_REPO_OWNER is required")
    @repo = ENV["GITHUB_REPO_NAME"] || raise(ArgumentError, "GITHUB_REPO_NAME is required")
    @token = ENV["GITHUB_TOKEN"] || raise(ArgumentError, "GITHUB_TOKEN is required")
    
    @from = normalize_date(params[:from])
    @to = normalize_date(params[:to])
    @metric_type = params[:metric_type]&.downcase
    @filter_author = params[:author]
    
    @api_client = GithubApiClient.new(owner: @owner, repo: @repo, token: @token)
  end

  # Get list of unique authors
  def unique_authors
    commits = fetch_commits_with_cache
    authors = CommitAnalyzer.unique_authors(commits)
    { authors: authors }
  end

  # Get statistically significant commits (outliers)
  def significant_commits
    commits = fetch_commits_with_cache
    CommitAnalyzer.significant_commits(commits)
  end

  # Get commit metrics aggregated by day of week
  def commit_metrics
    commits = fetch_commits_with_cache
    DataAggregator.by_day_of_week(
      commits,
      metric_type: @metric_type,
      author: @filter_author
    )
  end

  # Get word frequency from commit messages
  def commit_message_frequency
    commits = fetch_commits_with_cache
    frequencies = CommitAnalyzer.message_word_frequency(commits)
    { frequencies: frequencies }
  end

  private

  def fetch_commits_with_cache
    cache_key = "github_commits_#{@owner}_#{@repo}_#{@from}_#{@to}"
    
    Rails.cache.fetch(cache_key, expires_in: 15.minutes) do
      Rails.logger.info("Fetching commits from GitHub API for #{@owner}/#{@repo} (#{@from} to #{@to})")
      @api_client.fetch_commits(from: @from, to: @to)
    end
  end

  def normalize_date(date)
    raise ArgumentError, "Date is required" if date.nil? || date.to_s.strip.empty?
    
    # If already ISO8601, return as is
    return date if date.include?("T")
    
    # Parse and convert to ISO8601
    Date.parse(date).to_time.utc.iso8601
  rescue ArgumentError => e
    raise ArgumentError, "Invalid date format: #{date}. Expected YYYY-MM-DD"
  end
end

