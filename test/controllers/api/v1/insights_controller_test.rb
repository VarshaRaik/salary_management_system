require "test_helper"

class Api::V1::InsightsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @headers = auth_headers
  end

  # ---- BY COUNTRY ----

  test "by_country returns stats for all countries" do
    get api_v1_insights_by_country_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json["insights"].length >= 3  # India, USA, Japan
  end

  test "by_country filters by specific country" do
    get api_v1_insights_by_country_url, params: { country: "India" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert_equal 1, json["insights"].length

    insight = json["insights"].first
    assert_equal "India", insight["country"]
    assert_equal 2, insight["employee_count"]
    assert insight["min_salary"].to_f > 0
    assert insight["max_salary"].to_f >= insight["min_salary"].to_f
    assert insight["avg_salary"].to_f > 0
  end

  # ---- BY JOB TITLE ----

  test "by_job_title returns stats for job title in country" do
    get api_v1_insights_by_job_title_url, params: { country: "India", job_title: "Software Engineer" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    insight = json["insights"].first
    assert_equal "Software Engineer", insight["job_title"]
    assert_equal "India", insight["country"]
    assert_equal 2, insight["employee_count"]
  end

  test "by_job_title returns all when no filters" do
    get api_v1_insights_by_job_title_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json["insights"].length >= 1
  end

  # ---- BY DEPARTMENT ----

  test "by_department returns stats for all departments" do
    get api_v1_insights_by_department_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json["insights"].length >= 2  # Engineering, Product, Design
  end

  test "by_department filters by specific department" do
    get api_v1_insights_by_department_url, params: { department: "Engineering" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert_equal 1, json["insights"].length
    assert_equal "Engineering", json["insights"].first["department"]
  end

  # ---- HEADCOUNT ----

  test "headcount returns employee count per country" do
    get api_v1_insights_headcount_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert json["insights"].length >= 3

    countries = json["insights"].map { |i| i["country"] }
    assert_includes countries, "India"
    assert_includes countries, "USA"
    assert_includes countries, "Japan"
  end

  test "headcount filters by country" do
    get api_v1_insights_headcount_url, params: { country: "India" }, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    assert_equal 1, json["insights"].length
    assert_equal 2, json["insights"].first["employee_count"]
  end

  # ---- SUMMARY ----

  test "summary returns org-wide stats" do
    get api_v1_insights_summary_url, headers: @headers
    assert_response :success

    json = JSON.parse(response.body)
    insights = json["insights"]

    assert_equal 5, insights["total_employees"]
    assert insights["min_salary"].to_f > 0
    assert insights["max_salary"].to_f > 0
    assert insights["avg_salary"].to_f > 0
    assert insights["total_payroll"].to_f > 0
    assert insights["total_countries"] >= 3
    assert insights["total_departments"] >= 2
  end
end
