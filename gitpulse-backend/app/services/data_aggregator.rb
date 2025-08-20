require 'time'

# Aggregates and groups commit data by various dimensions
class DataAggregator
  include GithubConstants

  # Aggregate commits by day of week with specified metric
  def self.by_day_of_week(commits, metric_type:, author: nil)
    validate_metric_type!(metric_type)

    # Filter by author if specified
    filtered_commits = filter_by_author(commits, author)

    # Initialize buckets for each day
    buckets = DAYS_OF_WEEK.each_with_object({}) { |day, hash| hash[day] = 0 }

    # Aggregate data
    filtered_commits.each do |commit|
      day_name = get_day_name(commit)
      buckets[day_name] += calculate_metric_value(commit, metric_type)
    end

    # Return as array of { day, value } objects
    DAYS_OF_WEEK.map { |day| { day: day, value: buckets[day] } }
  end

  # Filter commits by author
  def self.filter_by_author(commits, author)
    return commits if author.blank?

    commits.select do |commit|
      author_id = CommitAnalyzer.extract_author_identifier(commit)
      author_id == author
    end
  end

  # Group commits by time period (day, week, month)
  def self.by_time_period(commits, period: :day)
    case period
    when :day
      group_by_day(commits)
    when :week
      group_by_week(commits)
    when :month
      group_by_month(commits)
    else
      raise ArgumentError, "Invalid period: #{period}. Must be :day, :week, or :month"
    end
  end

  private_class_method def self.validate_metric_type!(metric_type)
    unless VALID_METRIC_TYPES.include?(metric_type)
      raise ArgumentError, "Invalid metric_type: #{metric_type}. Must be one of: #{VALID_METRIC_TYPES.join(', ')}"
    end
  end

  private_class_method def self.get_day_name(commit)
    committed_date = commit["committedDate"]
    wday_index = Time.parse(committed_date).utc.wday
    DAYS_OF_WEEK[wday_index]
  end

  private_class_method def self.calculate_metric_value(commit, metric_type)
    case metric_type
    when "commits"
      1
    when "additions"
      commit["additions"].to_i
    when "deletions"
      commit["deletions"].to_i
    when "total_changes"
      commit["additions"].to_i + commit["deletions"].to_i
    else
      0
    end
  end

  private_class_method def self.group_by_day(commits)
    commits.group_by do |commit|
      Time.parse(commit["committedDate"]).utc.to_date
    end
  end

  private_class_method def self.group_by_week(commits)
    commits.group_by do |commit|
      date = Time.parse(commit["committedDate"]).utc.to_date
      date - date.wday # Start of week (Sunday)
    end
  end

  private_class_method def self.group_by_month(commits)
    commits.group_by do |commit|
      date = Time.parse(commit["committedDate"]).utc.to_date
      Date.new(date.year, date.month, 1)
    end
  end
end

