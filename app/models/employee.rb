class Employee < ApplicationRecord
  validates :full_name, presence: true, length: { maximum: 100 }
  validates :job_title, presence: true, length: { maximum: 100 }
  validates :department, presence: true, length: { maximum: 100 }
  validates :country, presence: true, length: { maximum: 100 }
  validates :salary, presence: true, numericality: { greater_than: 0, less_than: 10_000_000 }
  validates :email, presence: true, uniqueness: { case_sensitive: false },
                    format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :hire_date, presence: true

  # Scopes for filtering
  scope :by_country, ->(country) { where(country: country) if country.present? }
  scope :by_job_title, ->(title) { where(job_title: title) if title.present? }
  scope :by_department, ->(dept) { where(department: dept) if dept.present? }
  scope :search, ->(query) {
    where("full_name ILIKE :q OR email ILIKE :q OR job_title ILIKE :q", q: "%#{query}%") if query.present?
  }
end
