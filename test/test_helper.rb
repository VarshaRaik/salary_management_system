ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"

module ActiveSupport
  class TestCase
    # Run tests in parallel with specified workers
    parallelize(workers: :number_of_processors)

    # Setup all fixtures in test/fixtures/*.yml for all tests in alphabetical order.
    fixtures :all

    # Add more helper methods to be used by all tests here...
  end
end

# Auth helper for integration tests
module AuthTestHelper
  def auth_headers
    user = User.find_or_create_by!(email: "testauth@example.com") do |u|
      u.name = "Test Auth User"
      u.password = "password123"
      u.password_confirmation = "password123"
    end
    secret = Rails.application.secret_key_base
    token = JWT.encode({ user_id: user.id, exp: 24.hours.from_now.to_i }, secret, "HS256")
    { "Authorization" => "Bearer #{token}" }
  end
end

class ActionDispatch::IntegrationTest
  include AuthTestHelper
end
