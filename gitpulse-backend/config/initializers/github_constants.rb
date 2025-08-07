# GitHub API and Analytics Constants
module GithubConstants
  # GitHub GraphQL API endpoint
  GITHUB_GRAPHQL_ENDPOINT = URI("https://api.github.com/graphql").freeze

  # Valid metric types for commit metrics
  VALID_METRIC_TYPES = %w[commits additions deletions total_changes].freeze

  # Stop words for commit message word cloud
  STOP_WORDS = %w[
    the a an and or of to in on at for with by from is are was be this that
    has have it as you your I we us our their them will would can could should
    may might must been being had do does did done make made get got but if
    so out up no not when which who what where why how all each any both few
    more most other some such than then there these those very into through
    about after also around before between only over under again further once
    here
  ].freeze

  # Days of the week (Sunday = 0)
  DAYS_OF_WEEK = %w[Sun Mon Tue Wed Thu Fri Sat].freeze

  # Default pagination size for GitHub API (GitHub GraphQL max is 100)
  GITHUB_PAGE_SIZE = 100

  # Z-score threshold for significant commits detection
  ZSCORE_THRESHOLD = 2.0

  # Maximum date range allowed (in days)
  MAX_DATE_RANGE_DAYS = 365
end

