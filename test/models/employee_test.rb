require "test_helper"

class EmployeeTest < ActiveSupport::TestCase
  # ---- Validations ----

  test "valid employee saves successfully" do
    employee = Employee.new(
      full_name: "Test User",
      job_title: "Developer",
      department: "Engineering",
      country: "India",
      salary: 50000,
      email: "testuser@example.com",
      hire_date: Date.today
    )
    assert employee.valid?
  end

  test "full_name is required" do
    employee = employees(:rahul)
    employee.full_name = nil
    assert_not employee.valid?
    assert_includes employee.errors[:full_name], "can't be blank"
  end

  test "job_title is required" do
    employee = employees(:rahul)
    employee.job_title = nil
    assert_not employee.valid?
    assert_includes employee.errors[:job_title], "can't be blank"
  end

  test "department is required" do
    employee = employees(:rahul)
    employee.department = nil
    assert_not employee.valid?
  end

  test "country is required" do
    employee = employees(:rahul)
    employee.country = nil
    assert_not employee.valid?
  end

  test "salary must be present and greater than 0" do
    employee = employees(:rahul)

    employee.salary = nil
    assert_not employee.valid?

    employee.salary = 0
    assert_not employee.valid?

    employee.salary = -100
    assert_not employee.valid?

    employee.salary = 50000
    assert employee.valid?
  end

  test "salary must be less than 10 million" do
    employee = employees(:rahul)
    employee.salary = 10_000_001
    assert_not employee.valid?
  end

  test "email must be unique (case insensitive)" do
    duplicate = Employee.new(
      full_name: "Duplicate",
      job_title: "Tester",
      department: "QA",
      country: "India",
      salary: 40000,
      email: employees(:rahul).email.upcase,
      hire_date: Date.today
    )
    assert_not duplicate.valid?
    assert_includes duplicate.errors[:email], "has already been taken"
  end

  test "email must be valid format" do
    employee = employees(:rahul)
    employee.email = "invalid-email"
    assert_not employee.valid?
  end

  test "hire_date is required" do
    employee = employees(:rahul)
    employee.hire_date = nil
    assert_not employee.valid?
  end

  test "full_name max length is 100" do
    employee = employees(:rahul)
    employee.full_name = "A" * 101
    assert_not employee.valid?
  end

  # ---- Scopes ----

  test "scope by_country filters correctly" do
    india_employees = Employee.by_country("India")
    assert_equal 2, india_employees.count
    india_employees.each { |e| assert_equal "India", e.country }
  end

  test "scope by_job_title filters correctly" do
    engineers = Employee.by_job_title("Software Engineer")
    assert_equal 3, engineers.count
    engineers.each { |e| assert_equal "Software Engineer", e.job_title }
  end

  test "scope by_department filters correctly" do
    engineering = Employee.by_department("Engineering")
    assert_equal 3, engineering.count
  end

  test "scope search finds by name" do
    results = Employee.search("Rahul")
    assert_includes results, employees(:rahul)
  end

  test "scope search finds by email" do
    results = Employee.search("priya.patel")
    assert_includes results, employees(:priya)
  end

  test "scope search finds by job_title" do
    results = Employee.search("Designer")
    assert_includes results, employees(:jane)
  end

  test "scope returns all when query is nil" do
    assert_equal Employee.count, Employee.search(nil).count
    assert_equal Employee.count, Employee.by_country(nil).count
    assert_equal Employee.count, Employee.by_job_title(nil).count
    assert_equal Employee.count, Employee.by_department(nil).count
  end
end
