package com.employee.employee_management.controller;

import com.employee.employee_management.exceptions.DuplicateEmailException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.MethodArgumentNotValidException;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;


@RestControllerAdvice
public class GlobalExceptionHandler {


    // ==========================================
    // VALIDATION ERROR - 400
    // ==========================================

    @ExceptionHandler(
            MethodArgumentNotValidException.class
    )
    public ResponseEntity<Map<String, Object>>
    handleValidationException(
            MethodArgumentNotValidException exception) {


        Map<String, String> errors =
                new LinkedHashMap<>();


        exception.getBindingResult()
                .getFieldErrors()
                .forEach(error -> {

                    errors.put(
                            error.getField(),
                            error.getDefaultMessage()
                    );

                });


        Map<String, Object> response =
                new LinkedHashMap<>();


        response.put(
                "timestamp",
                LocalDateTime.now()
        );


        response.put(
                "status",
                HttpStatus.BAD_REQUEST.value()
        );


        response.put(
                "message",
                "Validation failed"
        );


        response.put(
                "errors",
                errors
        );


        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(response);
    }


    // ==========================================
    // DUPLICATE EMAIL - 409
    // ==========================================

    @ExceptionHandler(
            DuplicateEmailException.class
    )
    public ResponseEntity<Map<String, Object>>
    handleDuplicateEmailException(
            DuplicateEmailException exception) {


        Map<String, Object> response =
                new LinkedHashMap<>();


        response.put(
                "timestamp",
                LocalDateTime.now()
        );


        response.put(
                "status",
                HttpStatus.CONFLICT.value()
        );


        response.put(
                "message",
                exception.getMessage()
        );


        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(response);
    }


    // ==========================================
    // EMPLOYEE NOT FOUND - 404
    // ==========================================

    @ExceptionHandler(
            RuntimeException.class
    )
    public ResponseEntity<Map<String, Object>>
    handleRuntimeException(
            RuntimeException exception) {


        String message =
                exception.getMessage();


        if (
                message != null &&
                message.startsWith(
                        "Employee with ID"
                )
        ) {


            Map<String, Object> response =
                    new LinkedHashMap<>();


            response.put(
                    "timestamp",
                    LocalDateTime.now()
            );


            response.put(
                    "status",
                    HttpStatus.NOT_FOUND.value()
            );


            response.put(
                    "message",
                    message
            );


            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(response);
        }


        return createInternalServerError();
    }


    // ==========================================
    // GENERAL ERROR - 500
    // ==========================================

    @ExceptionHandler(
            Exception.class
    )
    public ResponseEntity<Map<String, Object>>
    handleGeneralException(
            Exception exception) {


        return createInternalServerError();
    }


    // ==========================================
    // CREATE 500 RESPONSE
    // ==========================================

    private ResponseEntity<Map<String, Object>>
    createInternalServerError() {


        Map<String, Object> response =
                new LinkedHashMap<>();


        response.put(
                "timestamp",
                LocalDateTime.now()
        );


        response.put(
                "status",
                HttpStatus.INTERNAL_SERVER_ERROR.value()
        );


        response.put(
                "message",
                "An unexpected error occurred"
        );


        return ResponseEntity
                .status(
                        HttpStatus.INTERNAL_SERVER_ERROR
                )
                .body(response);
    }

}