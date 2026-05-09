require "test_helper"

class Api::V1::EmployeesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @employee = employees(:rahul)
    @headers = auth_headers
  end

  # ---- INDEX ----

  test "index returns paginated employees" do
    get api_v1_employees_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json.key?("employees")
    assert json.key?("meta")
    assert_equal 5, json["employees"].length
    assert json["meta"]["total_count"] >= 5
  end

  test "index filters by country" do
    get api_v1_employees_url, params: { country: "India" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    json["employees"].each do |emp|
      assert_equal "India", emp["country"]
    end
  end

  test "index filters by job_title" do
    get api_v1_employees_url, params: { job_title: "Software Engineer" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    json["employees"].each do |emp|
      assert_equal "Software Engineer", emp["job_title"]
    end
  end

  test "index filters by department" do
    get api_v1_employees_url, params: { department: "Engineering" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    json["employees"].each do |emp|
      assert_equal "Engineering", emp["department"]
    end
  end

  test "index searches by name" do
    get api_v1_employees_url, params: { search: "Rahul" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json["employees"].any? { |e| e["full_name"] == "Rahul Sharma" }
  end

  test "index supports sorting" do
    get api_v1_employees_url, params: { sort: "salary", direction: "asc" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    salaries = json["employees"].map { |e| e["salary"].to_f }
    assert_equal salaries.sort, salaries
  end

  # ---- SHOW ----

  test "show returns employee" do
    get api_v1_employee_url(@employee), headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert_equal @employee.full_name, json["employee"]["full_name"]
  end

  test "show returns 404 for invalid id" do
    get api_v1_employee_url(id: 999999), headers: @headers
    assert_response :not_found

    json = JSON.parse(response.body)
    assert_equal "Employee not found", json["error"]
  end

  # ---- CREATE ----

  test "create with valid params" do
    assert_difference("Employee.count", 1) do
      post api_v1_employees_url, params: {
        employee: {
          full_name: "New Employee",
          job_title: "Analyst",
          department: "Finance",
          country: "UK",
          salary: 60000,
          email: "new.employee@example.com",
          hire_date: "2024-01-01"
        }
      }, headers: @headers
    end

    assert_response :created
    json = JSON.parse(response.body)
    assert_equal "New Employee", json["employee"]["full_name"]
  end

  test "create with invalid params returns errors" do
    assert_no_difference("Employee.count") do
      post api_v1_employees_url, params: {
        employee: { full_name: "", salary: -1 }
      }, headers: @headers
    end

    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].length > 0
  end

  # ---- UPDATE ----

  test "update with valid params" do
    patch api_v1_employee_url(@employee), params: {
      employee: { salary: 1300000 }
    }, headers: @headers

    assert_response :success
    json = JSON.parse(response.body)
    assert_equal 1300000.0, json["employee"]["salary"].to_f
  end

  test "update with invalid params returns errors" do
    patch api_v1_employee_url(@employee), params: {
      employee: { salary: -1 }
    }, headers: @headers

    assert_response :unprocessable_entity
  end

  # ---- DESTROY ----

  test "destroy deletes employee" do
    assert_difference("Employee.count", -1) do
      delete api_v1_employee_url(@employee), headers: @headers
    end

    assert_response :no_content
  end

  test "destroy returns 404 for invalid id" do
    delete api_v1_employee_url(id: 999999), headers: @headers
    assert_response :not_found
  end
end
