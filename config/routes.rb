Rails.application.routes.draw do
  # API routes
  namespace :api do
    namespace :v1 do
      resources :employees

      # Salary Insights
      namespace :insights do
        get "by_country",   to: "/api/v1/insights#by_country"
        get "by_job_title", to: "/api/v1/insights#by_job_title"
        get "by_department", to: "/api/v1/insights#by_department"
        get "headcount",    to: "/api/v1/insights#headcount"
        get "summary",      to: "/api/v1/insights#summary"
      end
    end
  end

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check
end
