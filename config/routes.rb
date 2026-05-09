Rails.application.routes.draw do
  # API routes
  namespace :api do
    namespace :v1 do
      resources :employees
    end
  end

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check
end
