# Custom exception for validation errors
class ValidationError < StandardError
  attr_reader :field, :details

  def initialize(message, field: nil, details: {})
    super(message)
    @field = field
    @details = details
  end
end

