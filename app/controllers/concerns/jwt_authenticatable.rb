module JwtAuthenticatable
  extend ActiveSupport::Concern

  SECRET_KEY = Rails.application.secret_key_base || "fallback_secret_key_for_dev"

  included do
    before_action :authenticate_user!
  end

  private

  def authenticate_user!
    token = extract_token
    if token
      decoded = decode_token(token)
      if decoded
        @current_user = User.find_by(id: decoded["user_id"])
      end
    end

    render json: { error: "Unauthorized" }, status: :unauthorized unless @current_user
  end

  def current_user
    @current_user
  end

  def extract_token
    header = request.headers["Authorization"]
    header&.split(" ")&.last
  end

  def encode_token(user_id)
    payload = {
      user_id: user_id,
      exp: 24.hours.from_now.to_i
    }
    JWT.encode(payload, SECRET_KEY, "HS256")
  end

  def decode_token(token)
    JWT.decode(token, SECRET_KEY, true, algorithm: "HS256").first
  rescue JWT::DecodeError, JWT::ExpiredSignature
    nil
  end
end
