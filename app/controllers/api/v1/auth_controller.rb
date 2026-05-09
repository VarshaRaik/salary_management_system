module Api
  module V1
    class AuthController < ApplicationController
      skip_before_action :authenticate_user!

      # POST /api/v1/auth/signup
      def signup
        user = User.new(signup_params)

        if user.save
          token = encode_token(user.id)
          render json: {
            user: { id: user.id, name: user.name, email: user.email },
            token: token
          }, status: :created
        else
          render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # POST /api/v1/auth/login
      def login
        user = User.find_by(email: params[:email]&.downcase)

        if user&.authenticate(params[:password])
          token = encode_token(user.id)
          render json: {
            user: { id: user.id, name: user.name, email: user.email },
            token: token
          }
        else
          render json: { error: "Invalid email or password" }, status: :unauthorized
        end
      end

      # GET /api/v1/auth/me
      def me
        authenticate_user!
        return unless @current_user

        render json: {
          user: { id: @current_user.id, name: @current_user.name, email: @current_user.email }
        }
      end

      private

      def signup_params
        params.permit(:name, :email, :password, :password_confirmation)
      end
    end
  end
end
