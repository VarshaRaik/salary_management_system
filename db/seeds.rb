# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

# ---- Create default HR Manager user ----
puts "Creating default HR Manager user..."
User.find_or_create_by!(email: "hr@company.com") do |user|
  user.name = "HR Manager"
  user.password = "password123"
  user.password_confirmation = "password123"
end
puts "Default user: hr@company.com / password123"


# ============================================================
# Seed Script — 10,000 Employees (Performance Optimized)
# Uses insert_all for bulk inserts instead of individual creates
# ============================================================

puts "🌱 Starting employee seed..."
start_time = Time.now

# ---- Load name files ----
first_names = File.readlines(Rails.root.join("db/data/first_names.txt"), chomp: true)
last_names  = File.readlines(Rails.root.join("db/data/last_names.txt"), chomp: true)

puts "  Loaded #{first_names.size} first names, #{last_names.size} last names"

# ---- Reference data ----
COUNTRIES = %w[India USA UK Germany Japan Canada Australia France Brazil Singapore].freeze

JOB_TITLES = [
  "Software Engineer", "Senior Software Engineer", "Staff Engineer",
  "Product Manager", "Senior Product Manager",
  "Designer", "Senior Designer", "UX Researcher",
  "Data Analyst", "Data Scientist", "ML Engineer",
  "DevOps Engineer", "QA Engineer", "Security Engineer",
  "Engineering Manager", "Director of Engineering",
  "HR Manager", "HR Specialist", "Recruiter",
  "Finance Analyst", "Accountant",
  "Marketing Manager", "Content Writer",
  "Sales Executive", "Account Manager",
  "Business Analyst", "Project Manager", "Scrum Master"
].freeze

DEPARTMENTS = [
  "Engineering", "Product", "Design", "Data Science",
  "DevOps", "QA", "Security", "HR", "Finance",
  "Marketing", "Sales", "Operations"
].freeze

# Salary ranges per country (annual, in local currency ~ USD equivalent)
SALARY_RANGES = {
  "India"      => 500_000..5_000_000,
  "USA"        => 60_000..250_000,
  "UK"         => 35_000..180_000,
  "Germany"    => 40_000..170_000,
  "Japan"      => 4_000_000..9_500_000,
  "Canada"     => 55_000..200_000,
  "Australia"  => 60_000..220_000,
  "France"     => 35_000..160_000,
  "Brazil"     => 40_000..200_000,
  "Singapore"  => 50_000..200_000
}.freeze

TOTAL_EMPLOYEES = 10_000
BATCH_SIZE = 2_000

# ---- Clear existing data ----
Employee.delete_all
puts "  Cleared existing employees"

# ---- Generate and insert in batches ----
now = Time.current
email_set = Set.new  # Track unique emails

employees_inserted = 0

(TOTAL_EMPLOYEES / BATCH_SIZE).times do |batch_num|
  records = []

  BATCH_SIZE.times do |i|
    first = first_names.sample
    last  = last_names.sample
    country = COUNTRIES.sample

    # Generate unique email
    seq = employees_inserted + i + 1
    email = "#{first.downcase}.#{last.downcase}.#{seq}@company.com"

    records << {
      full_name:  "#{first} #{last}",
      job_title:  JOB_TITLES.sample,
      department: DEPARTMENTS.sample,
      country:    country,
      salary:     rand(SALARY_RANGES[country]).round(2),
      email:      email,
      hire_date:  Date.new(2015, 1, 1) + rand(0..3800),
      created_at: now,
      updated_at: now
    }
  end

  # Bulk insert — skips validations & callbacks for performance
  Employee.insert_all(records)
  employees_inserted += BATCH_SIZE
  puts "  Inserted batch #{batch_num + 1} (#{employees_inserted}/#{TOTAL_EMPLOYEES})"
end

elapsed = (Time.now - start_time).round(2)
puts "✅ Seeded #{Employee.count} employees in #{elapsed} seconds"
