
module Api
  module V1
    class GithubAnalyticsController < ApplicationController
      before_action :validate_date_params, only: [:unique_authors, :significant_commits, :commit_metrics, :message_word_frequency]
      before_action :validate_metric_type, only: [:commit_metrics]

      def unique_authors
        data = GithubAnalyticsService.new(params).unique_authors
        render json: data, status: :ok
      end

      def significant_commits
        data = GithubAnalyticsService.new(params).significant_commits
        render json: data, status: :ok
      end

      def commit_metrics
        data = GithubAnalyticsService.new(params).commit_metrics
        render json: data, status: :ok
      end

      def message_word_frequency
        data = GithubAnalyticsService.new(params).commit_message_frequency
        render json: data, status: :ok
      end

      private

      def validate_date_params
        raise ValidationError.new("Missing required parameter: from", field: "from") if params[:from].blank?
        raise ValidationError.new("Missing required parameter: to", field: "to") if params[:to].blank?

        # Validate date format
        begin
          Date.parse(params[:from])
        rescue ArgumentError
          raise ValidationError.new("Invalid date format for 'from'. Expected YYYY-MM-DD", field: "from")
        end

        begin
          Date.parse(params[:to])
        rescue ArgumentError
          raise ValidationError.new("Invalid date format for 'to'. Expected YYYY-MM-DD", field: "to")
        end

        # Validate date range
        from_date = Date.parse(params[:from])
        to_date = Date.parse(params[:to])
        
        if from_date > to_date
          raise ValidationError.new("'from' date must be before 'to' date", field: "from", details: { from: params[:from], to: params[:to] })
        end

        # Validate date range is not too large (e.g., max 1 year)
        if (to_date - from_date).to_i > 3653
          raise ValidationError.new("Date range cannot exceed 3653 days", field: "to", details: { days: (to_date - from_date).to_i })
        end
      end

      def validate_metric_type
        valid_metrics = %w[commits additions deletions total_changes]
        metric = params[:metric_type]&.downcase
        
        if metric.blank?
          raise ValidationError.new("Missing required parameter: metric_type", field: "metric_type")
        end

        unless valid_metrics.include?(metric)
          raise ValidationError.new(
            "Invalid metric_type. Must be one of: #{valid_metrics.join(', ')}", 
            field: "metric_type",
            details: { valid_values: valid_metrics }
          )
        end
      end
    end
  end
end
