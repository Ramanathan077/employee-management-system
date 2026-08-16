package com.employee.employee_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.employee.employee_management.entity.Employee;

public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(
            String email,
            Long id
    );
}