module Api
  module V1
    class EmployeesController < ApplicationController
      before_action :set_employee, only: %i[show update destroy]

      # GET /api/v1/employees
      def index
        employees = Employee.all
        employees = employees.search(params[:search])
        employees = employees.by_country(params[:country])
        employees = employees.by_job_title(params[:job_title])
        employees = employees.by_department(params[:department])

        employees = employees.order(sort_column => sort_direction)
        employees = employees.page(params[:page]).per(params[:per_page] || 25)

        render json: {
          employees: employees,
          meta: {
            current_page: employees.current_page,
            total_pages: employees.total_pages,
            total_count: employees.total_count,
            per_page: employees.limit_value
          }
        }
      end

      # GET /api/v1/employees/:id
      def show
        render json: { employee: @employee }
      end

      # POST /api/v1/employees
      def create
        employee = Employee.new(employee_params)

        if employee.save
          render json: { employee: employee }, status: :created
        else
          render json: { errors: employee.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # PUT /api/v1/employees/:id
      def update
        if @employee.update(employee_params)
          render json: { employee: @employee }
        else
          render json: { errors: @employee.errors.full_messages }, status: :unprocessable_entity
        end
      end

      # DELETE /api/v1/employees/:id
      def destroy
        @employee.destroy
        head :no_content
      end

      private

      def set_employee
        @employee = Employee.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Employee not found" }, status: :not_found
      end

      def employee_params
        params.require(:employee).permit(:full_name, :job_title, :department, :country, :salary, :email, :hire_date)
      end

      def sort_column
        %w[full_name job_title department country salary hire_date created_at].include?(params[:sort]) ? params[:sort] : "created_at"
      end

      def sort_direction
        %w[asc desc].include?(params[:direction]) ? params[:direction] : "desc"
      end
    end
  end
end
