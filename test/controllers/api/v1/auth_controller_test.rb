require "test_helper"

class Api::V1::AuthControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = User.create!(
      name: "Test User",
      email: "test@example.com",
      password: "password123",
      password_confirmation: "password123"
    )
  end

  # ---- SIGNUP ----

  test "signup with valid params creates user and returns token" do
    assert_difference("User.count", 1) do
      post api_v1_auth_signup_url, params: {
        name: "New User",
        email: "new@example.com",
        password: "password123",
        password_confirmation: "password123"
      }
    end

    assert_response :created
    json = JSON.parse(response.body)
    assert json["token"].present?
    assert_equal "New User", json["user"]["name"]
  end

  test "signup with invalid params returns errors" do
    assert_no_difference("User.count") do
      post api_v1_auth_signup_url, params: { name: "", email: "bad", password: "12" }
    end

    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].length > 0
  end

  test "signup with duplicate email fails" do
    assert_no_difference("User.count") do
      post api_v1_auth_signup_url, params: {
        name: "Dup",
        email: "test@example.com",
        password: "password123",
        password_confirmation: "password123"
      }
    end

    assert_response :unprocessable_entity
  end

  # ---- LOGIN ----

  test "login with valid credentials returns token" do
    post api_v1_auth_login_url, params: { email: "test@example.com", password: "password123" }

    assert_response :success
    json = JSON.parse(response.body)
    assert json["token"].present?
    assert_equal "Test User", json["user"]["name"]
  end

  test "login with wrong password returns unauthorized" do
    post api_v1_auth_login_url, params: { email: "test@example.com", password: "wrong" }

    assert_response :unauthorized
    json = JSON.parse(response.body)
    assert_equal "Invalid email or password", json["error"]
  end

  test "login with non-existent email returns unauthorized" do
    post api_v1_auth_login_url, params: { email: "noone@example.com", password: "password123" }

    assert_response :unauthorized
  end

  # ---- ME ----

  test "me with valid token returns user" do
    post api_v1_auth_login_url, params: { email: "test@example.com", password: "password123" }
    token = JSON.parse(response.body)["token"]

    get api_v1_auth_me_url, headers: { "Authorization" => "Bearer #{token}" }

    assert_response :success
    json = JSON.parse(response.body)
    assert_equal "Test User", json["user"]["name"]
  end

  test "me without token returns unauthorized" do
    get api_v1_auth_me_url

    assert_response :unauthorized
  end

  # ---- PROTECTED ROUTES ----

  test "employees index without token returns unauthorized" do
    get api_v1_employees_url

    assert_response :unauthorized
  end

  test "employees index with valid token works" do
    post api_v1_auth_login_url, params: { email: "test@example.com", password: "password123" }
    token = JSON.parse(response.body)["token"]

    get api_v1_employees_url, headers: { "Authorization" => "Bearer #{token}" }

    assert_response :success
  end
end
