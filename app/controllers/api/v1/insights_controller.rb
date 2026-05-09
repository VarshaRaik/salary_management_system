module Api
  module V1
    class InsightsController < ApplicationController
      # GET /api/v1/insights/by_country?country=India
      # If no country param, returns stats for ALL countries
      def by_country
        scope = params[:country].present? ? Employee.by_country(params[:country]) : Employee.all

        stats = scope.group(:country).select(
          "country",
          "COUNT(*) AS employee_count",
          "MIN(salary) AS min_salary",
          "MAX(salary) AS max_salary",
          "ROUND(AVG(salary), 2) AS avg_salary",
          "SUM(salary) AS total_salary"
        )

        render json: { insights: stats }
      end

      # GET /api/v1/insights/by_job_title?country=India&job_title=Engineer
      def by_job_title
        scope = Employee.all
        scope = scope.by_country(params[:country])
        scope = scope.by_job_title(params[:job_title])

        stats = scope.group(:job_title, :country).select(
          "job_title",
          "country",
          "COUNT(*) AS employee_count",
          "ROUND(AVG(salary), 2) AS avg_salary",
          "MIN(salary) AS min_salary",
          "MAX(salary) AS max_salary"
        )

        render json: { insights: stats }
      end

      # GET /api/v1/insights/by_department?department=Engineering
      def by_department
        scope = params[:department].present? ? Employee.by_department(params[:department]) : Employee.all

        stats = scope.group(:department).select(
          "department",
          "COUNT(*) AS employee_count",
          "ROUND(AVG(salary), 2) AS avg_salary",
          "MIN(salary) AS min_salary",
          "MAX(salary) AS max_salary",
          "SUM(salary) AS total_salary"
        )

        render json: { insights: stats }
      end

      # GET /api/v1/insights/headcount?country=India
      def headcount
        scope = params[:country].present? ? Employee.by_country(params[:country]) : Employee.all

        stats = scope.group(:country).select(
          "country",
          "COUNT(*) AS employee_count"
        ).order("employee_count DESC")

        render json: { insights: stats }
      end

      # GET /api/v1/insights/summary
      def summary
        total = Employee.count
        salary_stats = Employee.select(
          "ROUND(MIN(salary), 2) AS min_salary",
          "ROUND(MAX(salary), 2) AS max_salary",
          "ROUND(AVG(salary), 2) AS avg_salary",
          "ROUND(SUM(salary), 2) AS total_payroll"
        ).take

        render json: {
          insights: {
            total_employees: total,
            min_salary: salary_stats.min_salary,
            max_salary: salary_stats.max_salary,
            avg_salary: salary_stats.avg_salary,
            total_payroll: salary_stats.total_payroll,
            total_countries: Employee.distinct.count(:country),
            total_departments: Employee.distinct.count(:department),
            total_job_titles: Employee.distinct.count(:job_title)
          }
        }
      end
    end
  end
end
