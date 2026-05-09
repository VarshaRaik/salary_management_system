require "test_helper"

class UserTest < ActiveSupport::TestCase
  test "valid user saves successfully" do
    user = User.new(
      name: "Test User",
      email: "newuser@example.com",
      password: "password123",
      password_confirmation: "password123"
    )
    assert user.valid?
  end

  test "name is required" do
    user = User.new(name: nil, email: "a@b.com", password: "password123")
    assert_not user.valid?
    assert_includes user.errors[:name], "can't be blank"
  end

  test "email is required" do
    user = User.new(name: "Test", email: nil, password: "password123")
    assert_not user.valid?
    assert_includes user.errors[:email], "can't be blank"
  end

  test "email must be valid format" do
    user = User.new(name: "Test", email: "invalid", password: "password123")
    assert_not user.valid?
  end

  test "email must be unique (case insensitive)" do
    User.create!(name: "First", email: "dup@example.com", password: "password123", password_confirmation: "password123")
    dup = User.new(name: "Second", email: "DUP@example.com", password: "password123")
    assert_not dup.valid?
    assert_includes dup.errors[:email], "has already been taken"
  end

  test "password minimum length is 6" do
    user = User.new(name: "Test", email: "short@example.com", password: "12345")
    assert_not user.valid?
    assert_includes user.errors[:password], "is too short (minimum is 6 characters)"
  end

  test "authenticate with correct password returns user" do
    user = User.create!(name: "Auth", email: "auth@example.com", password: "password123", password_confirmation: "password123")
    assert user.authenticate("password123")
  end

  test "authenticate with wrong password returns false" do
    user = User.create!(name: "Auth2", email: "auth2@example.com", password: "password123", password_confirmation: "password123")
    assert_not user.authenticate("wrongpassword")
  end
end
