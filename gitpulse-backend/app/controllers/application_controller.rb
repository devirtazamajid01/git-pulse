# handle exceptions globally
class ApplicationController < ActionController::API

  rescue_from ValidationError do |exception|
    render json: { 
      error: exception.message,
      field: exception.field,
      details: exception.details
    }, status: :bad_request
  end

  rescue_from ArgumentError do |exception|
    render json: { error: exception.message }, status: :unprocessable_entity
  end

  rescue_from GithubApiError do |exception|
    Rails.logger.error("GitHub API Error: #{exception.message}")
    render json: { 
      error: exception.message,
      status_code: exception.status_code
    }, status: :bad_gateway
  end

  rescue_from StandardError do |exception|
    Rails.logger.error("Exception: #{exception.class} - #{exception.message}")
    Rails.logger.error(exception.backtrace&.first(10)&.join("\n"))
    
    if Rails.env.development?
      render json: { 
        error: exception.message, 
        type: exception.class.name,
        backtrace: exception.backtrace&.first(10) 
      }, status: :internal_server_error
    else
      render json: { 
        error: "An unexpected error occurred. Please try again later." 
      }, status: :internal_server_error
    end
  end
end
