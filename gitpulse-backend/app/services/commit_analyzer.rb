# Analyzes commits for patterns and statistics
class CommitAnalyzer
  include GithubConstants

  # Extract unique authors from commits
  def self.unique_authors(commits)
    commits.map { |c| extract_author_identifier(c) }.compact.uniq.sort
  end

  # Find statistically significant commits (outliers by total changes)
  def self.significant_commits(commits)
    return [] if commits.empty?

    total_changes = commits.map { |c| calculate_total_changes(c) }
    mean = calculate_mean(total_changes)
    stddev = calculate_standard_deviation(total_changes, mean)

    significant = commits.select do |c|
      total = calculate_total_changes(c)
      z_score = stddev.zero? ? 0 : (total - mean) / stddev
      z_score.abs > ZSCORE_THRESHOLD
    end

    format_significant_commits(significant)
  end

  # Calculate word frequency from commit messages
  def self.message_word_frequency(commits)
    messages = commits.map { |c| c["message"] }.join(" ")
    words = messages.downcase.scan(/\b[a-z]{2,}\b/)
    words.reject! { |w| STOP_WORDS.include?(w) }

    # Return top 100 most frequent words
    words.tally.sort_by { |_word, count| -count }.first(100).to_h
  end

  # Helper methods
  def self.extract_author_identifier(commit)
    commit.dig("author", "user", "login") || commit.dig("author", "email")
  end

  def self.calculate_total_changes(commit)
    (commit["additions"] || 0).to_i + (commit["deletions"] || 0).to_i
  end

  private_class_method def self.calculate_mean(values)
    return 0 if values.empty?
    values.sum / values.size.to_f
  end

  private_class_method def self.calculate_standard_deviation(values, mean)
    return 0 if values.empty?
    variance = values.map { |x| (x - mean)**2 }.sum / values.size.to_f
    Math.sqrt(variance)
  end

  private_class_method def self.format_significant_commits(commits)
    commits.map do |c|
      {
        sha: c["oid"],
        message: c["message"],
        author: extract_author_identifier(c),
        date: c["committedDate"],
        committedDate: c["committedDate"],
        totalChanges: calculate_total_changes(c)
      }
    end
  end
end

