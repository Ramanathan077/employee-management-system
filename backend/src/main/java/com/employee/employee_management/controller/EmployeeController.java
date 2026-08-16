package com.employee.employee_management.controller;

import com.employee.employee_management.entity.Employee;
import com.employee.employee_management.exceptions.DuplicateEmailException;
import com.employee.employee_management.repository.EmployeeRepository;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {

    private final EmployeeRepository employeeRepository;

    public EmployeeController(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // GET ALL EMPLOYEES
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {

        List<Employee> employees = employeeRepository.findAll();

        return ResponseEntity.ok(employees);
    }

    // GET EMPLOYEE BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(
            @PathVariable Long id) {

        Optional<Employee> employee =
                employeeRepository.findById(id);

        if (employee.isEmpty()) {
            throw new RuntimeException(
                    "Employee with ID " + id + " not found"
            );
        }

        return ResponseEntity.ok(employee.get());
    }

    // ADD EMPLOYEE
    @PostMapping
    public ResponseEntity<Employee> addEmployee(
            @Valid @RequestBody Employee employee) {

        boolean emailExists =
                employeeRepository.existsByEmailIgnoreCase(
                        employee.getEmail()
                );

        if (emailExists) {
            throw new DuplicateEmailException(
                    employee.getEmail()
            );
        }

        employee.setId(null);

        Employee savedEmployee =
                employeeRepository.save(employee);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedEmployee);
    }

    // UPDATE EMPLOYEE
    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody Employee employee) {

        Optional<Employee> existingEmployee =
                employeeRepository.findById(id);

        if (existingEmployee.isEmpty()) {
            throw new RuntimeException(
                    "Employee with ID " + id + " not found"
            );
        }

        boolean emailExists =
                employeeRepository
                        .existsByEmailIgnoreCaseAndIdNot(
                                employee.getEmail(),
                                id
                        );

        if (emailExists) {
            throw new DuplicateEmailException(
                    employee.getEmail()
            );
        }

        Employee employeeToUpdate =
                existingEmployee.get();

        employeeToUpdate.setFname(
                employee.getFname()
        );

        employeeToUpdate.setLname(
                employee.getLname()
        );

        employeeToUpdate.setEmail(
                employee.getEmail()
        );

        employeeToUpdate.setSalary(
                employee.getSalary()
        );

        employeeToUpdate.setDepartment(
                employee.getDepartment()
        );

        employeeToUpdate.setDesignation(
                employee.getDesignation()
        );

        employeeToUpdate.setJoiningDate(
                employee.getJoiningDate()
        );

        Employee updatedEmployee =
                employeeRepository.save(
                        employeeToUpdate
                );

        return ResponseEntity.ok(updatedEmployee);
    }

    // DELETE EMPLOYEE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Long id) {

        Optional<Employee> employee =
                employeeRepository.findById(id);

        if (employee.isEmpty()) {
            throw new RuntimeException(
                    "Employee with ID " + id + " not found"
            );
        }

        employeeRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}