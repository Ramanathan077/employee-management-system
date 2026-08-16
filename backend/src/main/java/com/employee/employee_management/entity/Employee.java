package com.employee.employee_management.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

@Entity
@Table(name = "employees_table")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50, message = "First name must contain 2 to 50 characters")
    @Column(name = "f_name", nullable = false)
    private String fname;


    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50, message = "Last name must contain 2 to 50 characters")
    @Column(name = "l_name", nullable = false)
    private String lname;


    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    @Column(name = "mail", nullable = false)
    private String email;


    @NotNull(message = "Salary is required")
    @Min(value = 1, message = "Salary must be greater than 0")
    @Column(name = "sal", nullable = false)
    private Long salary;


    @NotBlank(message = "Department is required")
    @Size(max = 50, message = "Department cannot exceed 50 characters")
    @Column(name = "dep", nullable = false)
    private String department;


    @NotBlank(message = "Designation is required")
    @Size(max = 50, message = "Designation cannot exceed 50 characters")
    @Column(name = "des", nullable = false)
    private String designation;


    @NotNull(message = "Joining date is required")
    @PastOrPresent(message = "Joining date cannot be in the future")
    @Column(name = "jd", nullable = false)
    private LocalDate joiningDate;


    // Constructor
    public Employee() {
    }


    // Getters and Setters

    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public String getFname() {
        return fname;
    }


    public void setFname(String fname) {
        this.fname = fname;
    }


    public String getLname() {
        return lname;
    }


    public void setLname(String lname) {
        this.lname = lname;
    }


    public String getEmail() {
        return email;
    }


    public void setEmail(String email) {
        this.email = email;
    }


    public Long getSalary() {
        return salary;
    }


    public void setSalary(Long salary) {
        this.salary = salary;
    }


    public String getDepartment() {
        return department;
    }


    public void setDepartment(String department) {
        this.department = department;
    }


    public String getDesignation() {
        return designation;
    }


    public void setDesignation(String designation) {
        this.designation = designation;
    }


    public LocalDate getJoiningDate() {
        return joiningDate;
    }


    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }
}
