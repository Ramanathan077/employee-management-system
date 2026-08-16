


# Employee Management System

A full-stack Employee Management System built using Angular, Spring Boot, Java, Spring Data JPA, Hibernate, and MySQL.

The application allows users to manage employee records through a modern web interface with CRUD operations, validation, search, sorting, pagination, dashboard statistics, dark mode, responsive UI, and a separate landing page.

## Application Preview

![Employee Management Dashboard](screenshots/dashboard.PNG)

## Features

- Employee CRUD operations
- Add new employees
- Edit existing employees
- Delete employees
- Employee form validation
- Backend validation
- Global exception handling
- Employee search
- Employee sorting
- Pagination
- Dashboard statistics
- Dark mode
- Responsive UI
- REST API integration
- MySQL database integration
- Separate landing page
- Angular routing
- Git and GitHub version control

## Technology Stack

### Frontend

- Angular
- TypeScript
- HTML
- CSS

### Backend

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API
- Maven

### Database

- MySQL

### Development Tools

- Visual Studio Code
- DBeaver
- MySQL
- Maven
- Git
- GitHub

## Application Architecture

The application follows a layered full-stack architecture.

```text
                    Employee Management System

                         Angular Frontend
                               |
                               |
                         HTTP / REST API
                               |
                               v
                       Spring Boot Backend
                               |
                               |
                         Service Layer
                               |
                               v
                    Spring Data JPA / Hibernate
                               |
                               v
                         MySQL Database
````

### Request Flow

```text
User
 |
 v
Angular UI
 |
 | HTTP Request
 v
Spring Boot Controller
 |
 v
Service Layer
 |
 v
Repository
 |
 v
MySQL Database
 |
 v
Response
 |
 v
Angular UI
```

## Project Structure

```text
employee-management/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── employee/
│   │       │           └── employee_management/
│   │       │               ├── controller/
│   │       │               ├── entity/
│   │       │               ├── repository/
│   │       │               ├── service/
│   │       │               └── exception/
│   │       │
│   │       └── resources/
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── components/
│   │       ├── models/
│   │       ├── services/
│   │       ├── app.routes.ts
│   │       └── ...
│   │
│   └── package.json
│
├── screenshots/
│   ├── add-employee.PNG
│   ├── backend-project.png
│   ├── dashboard.PNG
│   ├── database-table.PNG
│   ├── edit-employee.PNG
│   ├── landing-page1.PNG
│   ├── landing.PNG
│   ├── search.PNG
│   └── sorting.PNG
│
├── .gitignore
└── README.md
```

# Project Development

## Step 1 — Create the Project

The project was divided into two main parts:

```text
Frontend → Angular
Backend  → Spring Boot
Database → MySQL
```

The frontend is responsible for the user interface, while the backend provides REST APIs and communicates with the MySQL database.

# Backend Development

## Step 2 — Create the Spring Boot Backend

The backend was created using Spring Boot with Java.

The backend is responsible for:

* Employee CRUD operations
* REST API endpoints
* Database communication
* Business logic
* Validation
* Exception handling

Maven is used for dependency management and project building.

### Backend Project

![Backend Project](screenshots/backend-project.png)

## Step 3 — Create the MySQL Database

A MySQL database named `employee_management` was created for storing employee information.

The main employee table is:

```text
employees_table
```

The table contains employee information such as:

| Column | Description  |
| ------ | ------------ |
| id     | Employee ID  |
| f_name | First name   |
| l_name | Last name    |
| mail   | Email        |
| sal    | Salary       |
| dep    | Department   |
| des    | Designation  |
| jd     | Joining date |

### Database

![Employee Database Table](screenshots/database-table.PNG)

## Step 4 — Create the Employee Entity

The `Employee` entity represents the employee table in the MySQL database.

JPA annotations are used to map the Java class to the database table.

Validation annotations are also used to validate employee information.

Examples include:

```text
@NotBlank
@Email
@Min
@NotNull
@PastOrPresent
@Size
```

The employee entity contains:

* ID
* First name
* Last name
* Email
* Salary
* Department
* Designation
* Joining date

## Step 5 — Create the Employee Repository

The employee repository was created using Spring Data JPA.

The repository extends `JpaRepository`:

```java
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
}
```

By extending `JpaRepository`, common database operations such as saving, finding, updating, and deleting employees can be performed without manually writing SQL for every operation.

## Step 6 — Implement the Backend Layers

The backend follows a layered structure:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
MySQL
```

### Controller

The controller exposes REST API endpoints to the Angular frontend.

### Service

The service layer contains the application logic required for employee operations.

### Repository

The repository communicates with the database using Spring Data JPA.

# REST API

## Step 7 — REST API Endpoints

The backend exposes the following REST endpoints:

| Method | Endpoint              | Description        |
| ------ | --------------------- | ------------------ |
| GET    | `/api/employees`      | Get all employees  |
| GET    | `/api/employees/{id}` | Get employee by ID |
| POST   | `/api/employees`      | Add employee       |
| PUT    | `/api/employees/{id}` | Update employee    |
| DELETE | `/api/employees/{id}` | Delete employee    |

# Validation and Exception Handling

## Step 8 — Backend Validation

Backend validation was implemented using Jakarta Bean Validation.

The following validations are applied:

* First name cannot be blank
* First name must contain at least 2 characters
* Last name cannot be blank
* Last name must contain at least 2 characters
* Email must have a valid format
* Salary must be greater than zero
* Department is required
* Designation is required
* Joining date is required
* Joining date cannot be in the future

Validation is performed on the backend even if frontend validation is already present.

This provides an additional layer of protection against invalid data.

## Step 9 — Global Exception Handling

A global exception handler was implemented to handle errors consistently across the backend.

Instead of allowing exceptions to produce uncontrolled responses, errors are handled centrally.

An example error response is:

```json
{
  "timestamp": "...",
  "status": 400,
  "error": "Bad Request",
  "path": "/api/employees"
}
```

This makes API errors easier for the frontend and users to understand.

# Frontend Development

## Step 10 — Create the Angular Frontend

The frontend was developed using Angular.

The Angular application is responsible for:

* Displaying employees
* Employee forms
* CRUD operations
* Search
* Sorting
* Pagination
* Dashboard statistics
* Dark mode
* Responsive design
* Navigation between pages

## Step 11 — Create the Employee Model

An Employee model was created in Angular to represent employee data received from the backend.

The model contains:

* ID
* First name
* Last name
* Email
* Salary
* Department
* Designation
* Joining date

This provides a consistent structure for employee data throughout the Angular application.

## Step 12 — Create the Employee Service

An Angular service was created to communicate with the Spring Boot REST API.

The service uses Angular `HttpClient`.

The service handles:

* GET employees
* GET employee by ID
* POST employee
* PUT employee
* DELETE employee

The communication flow is:

```text
Angular Component
       ↓
Employee Service
       ↓
HttpClient
       ↓
Spring Boot REST API
```

# Employee Dashboard

## Step 13 — Build the Employee Dashboard

The dashboard provides the main interface for managing employees.

It includes:

* Employee statistics
* Search
* Sorting
* Pagination
* Add Employee
* Edit Employee
* Delete Employee
* Dark mode

![Employee Dashboard](screenshots/dashboard.PNG)

# Employee CRUD Operations

## Step 14 — Add Employee

The Add Employee form allows users to enter employee information.

The form contains:

* First Name
* Last Name
* Email
* Salary
* Department
* Designation
* Joining Date

![Add Employee](screenshots/add-employee.PNG)

### Add Employee Flow

```text
User enters employee details
          ↓
Angular form validation
          ↓
Employee Service
          ↓
POST /api/employees
          ↓
Spring Boot Controller
          ↓
Service Layer
          ↓
Repository
          ↓
MySQL
          ↓
Response returned to Angular
          ↓
Employee displayed in the table
```

## Step 15 — Edit Employee

The Edit functionality allows an existing employee record to be modified.

When the user clicks the Edit button:

```text
Existing Employee
       ↓
Employee data loaded into form
       ↓
User modifies information
       ↓
PUT /api/employees/{id}
       ↓
Spring Boot
       ↓
JPA / Hibernate
       ↓
MySQL
       ↓
Updated Employee
```

![Edit Employee](screenshots/edit-employee.PNG)

## Step 16 — Delete Employee

Employees can be removed using the Delete button.

The Angular application sends:

```text
DELETE /api/employees/{id}
```

The backend deletes the corresponding employee record from the database.

After a successful deletion, the employee list is refreshed.

# Search, Sorting and Pagination

## Step 17 — Employee Search

A search feature was implemented to quickly find employee records.

The search interface allows users to filter the employee list based on employee information.

![Employee Search](screenshots/search.PNG)

## Step 18 — Employee Sorting

Sorting was added to make employee records easier to organize.

Sortable columns can be used to arrange employee information in ascending or descending order.

![Employee Sorting](screenshots/sorting.PNG)

## Step 19 — Pagination

Pagination was implemented to prevent a large number of employee records from being displayed on a single page.

Users can navigate between pages using the pagination controls.

# Dashboard Statistics

## Step 20 — Dashboard Statistics

The dashboard displays summary information about employee records.

The dashboard includes:

* Total Employees
* Total Salary
* Average Salary
* Highest Salary
* Number of Departments

These statistics provide a quick overview of the employee data.

# Landing Page

## Step 21 — Create the Landing Page

A separate landing page was created as the entry point to the application.

The landing page provides:

* Project introduction
* Feature overview
* Technology information
* Dashboard preview
* Navigation to the employee dashboard

The application flow is:

```text
Landing Page
      ↓
Open Employee Dashboard
      ↓
Employee Management Dashboard
```

### Landing Page

![Landing Page](screenshots/landing-page1.PNG)

## Step 22 — Angular Routing

Angular routing was used to separate the landing page and employee dashboard.

The main routes are:

| Route        | Page               |
| ------------ | ------------------ |
| `/`          | Landing Page       |
| `/dashboard` | Employee Dashboard |

This allows the application to have a dedicated landing page while keeping the employee management functionality on a separate dashboard route.

# Dark Mode

## Step 23 — Dark Mode

A dark mode feature was added to provide an alternative visual theme for the application.

Users can switch between light and dark themes using the theme toggle.

The dashboard and application UI were designed to work with the selected theme.

# Responsive Design

## Step 24 — Responsive UI

The application UI was designed to work across different screen sizes.

Responsive styling was applied to:

* Dashboard
* Employee table
* Forms
* Buttons
* Search
* Navigation
* Landing page

# Testing

## Step 25 — Application Testing

The application was tested for the major functionality implemented during development.

### CRUD Testing

* Add employee
* Edit employee
* Delete employee
* Retrieve employees

### UI Testing

* Search
* Sorting
* Pagination
* Dashboard statistics
* Landing page navigation
* Dark mode

### Validation Testing

* Required fields
* Email validation
* Salary validation
* Joining date validation
* Backend validation

### API Testing

The REST API endpoints were tested to verify communication between the Angular frontend, Spring Boot backend, and MySQL database.

# Challenges and Solutions

## Challenge 1 — UI Not Updating Immediately

### Problem

After successfully adding an employee to the database, the new employee was not immediately reflected in the Angular table.

### Solution

The Angular employee array was updated using the employee returned from the POST request so that the UI immediately reflected the newly created record.

## Challenge 2 — Employee Update Issue

### Problem

During the development process, updating an employee initially resulted in an additional record appearing instead of properly updating the existing record.

### Solution

The update logic was corrected to use the employee ID and replace the matching employee in the Angular employee list after a successful PUT request.

## Challenge 3 — Frontend and Backend Validation

### Problem

Only validating data on the frontend would not be sufficient because API requests can also be sent directly to the backend.

### Solution

Validation was implemented on both the Angular frontend and Spring Boot backend.

This provides two layers of validation:

```text
Frontend Validation
        +
Backend Validation
        ↓
More reliable employee data
```

## Challenge 4 — Auto-Increment Employee IDs

### Problem

When an employee was deleted, MySQL did not reuse the deleted employee ID when another employee was added.

For example:

```text
1
2
3
```

After deleting employee `3` and adding another employee:

```text
1
2
4
```

### Solution

The MySQL auto-increment behavior was retained.

Employee IDs are database-generated unique identifiers, so deleted IDs are not manually reused.

# How to Run the Project

## Prerequisites

Install the following before running the project:

* Java 21
* Maven
* Node.js
* Angular CLI
* MySQL
* Git
* Visual Studio Code

## 1. Clone the Repository

Clone the repository:

```bash
git clone https://github.com/Ramanathan077/employee-management-system.git
```

Then enter the project directory:

```bash
cd employee-management-system
```

## 2. Create the Database

Start MySQL and create the database:

```sql
CREATE DATABASE employee_management;
```

The application uses the `employees_table` table for employee records.

## 3. Configure the Backend

Open:

```text
backend/src/main/resources/application.properties
```

Configure your local MySQL connection.

Do not commit your actual database password to GitHub.

Example:

```properties
spring.application.name=employee-management

spring.datasource.url=jdbc:mysql://localhost:3306/employee_management
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set the database password in your local environment before starting the backend.

## 4. Start the Spring Boot Backend

Open a terminal:

```bash
cd backend
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

## 5. Start the Angular Frontend

Open a second terminal:

```bash
cd frontend
npm install
ng serve
```

The frontend runs on:

```text
http://localhost:4200
```

Open the frontend URL in your browser.

# Screenshots

## Landing Page

![Landing Page](screenshots/landing-page1.PNG)

## Landing Page Preview

![Landing Page Preview](screenshots/landing.PNG)

## Employee Dashboard

![Employee Dashboard](screenshots/dashboard.PNG)

## Add Employee

![Add Employee](screenshots/add-employee.PNG)

## Edit Employee

![Edit Employee](screenshots/edit-employee.PNG)

## Search

![Employee Search](screenshots/search.PNG)

## Sorting

![Employee Sorting](screenshots/sorting.PNG)

## Backend Project

![Backend Project](screenshots/backend-project.png)

## Database

![Database Table](screenshots/database-table.PNG)

# Future Improvements

The following features could be added in future versions:

* Authentication and authorization
* Role-based access control
* Employee profile pages
* Advanced filtering
* Export employee data to CSV/PDF
* Cloud deployment
* Automated unit and integration testing

# Project Status

The current version of the project is a completed full-stack employee management application suitable for portfolio demonstration and technical interviews.

# Author

**Ramanathan**

GitHub: [Ramanathan077](https://github.com/Ramanathan077)

