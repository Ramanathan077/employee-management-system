import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';


@Component({
  selector: 'app-employee-list',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})


export class EmployeeList implements OnInit {


  // ==========================================
  // EMPLOYEE DATA
  // ==========================================

  employees: Employee[] = [];

  filteredEmployees: Employee[] = [];

  paginatedEmployees: Employee[] = [];


  // ==========================================
  // FORM
  // ==========================================

  showForm = false;

  editMode = false;


  // ==========================================
  // SEARCH
  // ==========================================

  searchText = '';


  // ==========================================
  // MESSAGES
  // ==========================================

  successMessage = '';

  errorMessage = '';


  // ==========================================
  // LOADING
  // ==========================================

  isLoading = false;


  // ==========================================
  // DARK MODE
  // ==========================================

  darkMode = false;


  // ==========================================
  // SORTING
  // ==========================================

  sortColumn = '';

  sortDirection: 'asc' | 'desc' = 'asc';


  // ==========================================
  // PAGINATION
  // ==========================================

  currentPage = 1;

  pageSize = 5;

  totalPages = 1;

  pageNumbers: number[] = [];


  // ==========================================
  // DASHBOARD
  // ==========================================

  totalEmployees = 0;

  totalSalary = 0;

  averageSalary = 0;

  highestSalary = 0;

  totalDepartments = 0;


  // ==========================================
  // NEW EMPLOYEE
  // ==========================================

  newEmployee: Employee = {

    fname: '',
    lname: '',
    email: '',
    salary: 0,
    department: '',
    designation: '',
    joiningDate: ''

  };


  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}


  // ==========================================
  // INITIALIZE
  // ==========================================

  ngOnInit(): void {

    const savedTheme =
      localStorage.getItem('employee-theme');

    if (savedTheme === 'dark') {

      this.darkMode = true;

    }


    this.loadEmployees();

  }


  // ==========================================
  // DARK MODE
  // ==========================================

  toggleDarkMode(): void {

    this.darkMode = !this.darkMode;


    localStorage.setItem(
      'employee-theme',
      this.darkMode
        ? 'dark'
        : 'light'
    );

  }


  // ==========================================
  // LOAD EMPLOYEES
  // ==========================================

  loadEmployees(): void {

    this.isLoading = true;

    this.errorMessage = '';


    this.employeeService.getEmployees().subscribe({

      next: (data) => {

        this.employees = data;

        this.updateDashboard();

        this.searchEmployees();

        this.isLoading = false;

      },

      error: (error) => {

        console.error(
          'Error loading employees:',
          error
        );

        this.isLoading = false;

        this.errorMessage =
          'Unable to load employees. Please try again.';

      }

    });

  }


  // ==========================================
  // DASHBOARD
  // ==========================================

  updateDashboard(): void {

    this.totalEmployees =
      this.employees.length;


    this.totalSalary = 0;

    this.averageSalary = 0;

    this.highestSalary = 0;


    if (this.employees.length === 0) {

      this.totalDepartments = 0;

      return;

    }


    for (const employee of this.employees) {

      this.totalSalary += employee.salary;

    }


    this.averageSalary =
      this.totalSalary /
      this.totalEmployees;


    this.highestSalary =
      Math.max(
        ...this.employees.map(
          employee => employee.salary
        )
      );


    const departments =
      new Set(
        this.employees.map(
          employee =>
            employee.department
              .trim()
              .toLowerCase()
        )
      );


    this.totalDepartments =
      departments.size;

  }


  // ==========================================
  // ADD EMPLOYEE
  // ==========================================

  addEmployee(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.successMessage = '';


    this.employeeService
      .addEmployee(this.newEmployee)
      .subscribe({

        next: (response) => {

          this.employees = [
            ...this.employees,
            response
          ];


          this.updateDashboard();

          this.currentPage = 1;

          this.searchEmployees();

          this.showForm = false;

          this.editMode = false;

          this.resetForm();

          this.isLoading = false;


          this.showSuccessMessage(
            'Employee added successfully.'
          );


          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error adding employee:',
            error
          );

          this.isLoading = false;

          this.handleApiError(error);

        }

      });

  }


  // ==========================================
  // EDIT EMPLOYEE
  // ==========================================

  editEmployee(employee: Employee): void {

    this.newEmployee = {
      ...employee
    };

    this.showForm = true;

    this.editMode = true;

    this.errorMessage = '';

  }


  // ==========================================
  // UPDATE EMPLOYEE
  // ==========================================

  updateEmployee(): void {

    if (!this.newEmployee.id) {

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.successMessage = '';


    this.employeeService
      .updateEmployee(
        this.newEmployee.id,
        this.newEmployee
      )
      .subscribe({

        next: (response) => {

          const index =
            this.employees.findIndex(
              employee =>
                employee.id === response.id
            );


          if (index !== -1) {

            this.employees[index] =
              response;

            this.employees = [
              ...this.employees
            ];

          }


          this.updateDashboard();

          this.searchEmployees();

          this.showForm = false;

          this.editMode = false;

          this.resetForm();

          this.isLoading = false;


          this.showSuccessMessage(
            'Employee updated successfully.'
          );


          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error updating employee:',
            error
          );

          this.isLoading = false;

          this.handleApiError(error);

        }

      });

  }


  // ==========================================
  // DELETE EMPLOYEE
  // ==========================================

  deleteEmployee(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this employee?'
    );


    if (!confirmed) {

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.successMessage = '';


    this.employeeService
      .deleteEmployee(id)
      .subscribe({

        next: () => {

          this.employees =
            this.employees.filter(
              employee =>
                employee.id !== id
            );


          this.updateDashboard();


          const maximumPage =
            Math.max(
              1,
              Math.ceil(
                this.filteredEmployees.length /
                this.pageSize
              )
            );


          if (
            this.currentPage >
            maximumPage
          ) {

            this.currentPage =
              maximumPage;

          }


          this.searchEmployees();

          this.isLoading = false;


          this.showSuccessMessage(
            'Employee deleted successfully.'
          );


          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error deleting employee:',
            error
          );

          this.isLoading = false;

          this.handleApiError(error);

        }

      });

  }


  // ==========================================
  // SEARCH
  // ==========================================

  searchEmployees(): void {

    const search =
      this.searchText
        .trim()
        .toLowerCase();


    if (!search) {

      this.filteredEmployees = [
        ...this.employees
      ];

    } else {

      this.filteredEmployees =
        this.employees.filter(
          employee =>

            employee.fname
              .toLowerCase()
              .includes(search) ||

            employee.lname
              .toLowerCase()
              .includes(search) ||

            employee.email
              .toLowerCase()
              .includes(search) ||

            employee.department
              .toLowerCase()
              .includes(search) ||

            employee.designation
              .toLowerCase()
              .includes(search)

        );

    }


    this.currentPage = 1;

    this.updatePagination();

  }


  // ==========================================
  // SORT
  // ==========================================

  sortEmployees(column: string): void {

    if (this.sortColumn === column) {

      this.sortDirection =
        this.sortDirection === 'asc'
          ? 'desc'
          : 'asc';

    } else {

      this.sortColumn = column;

      this.sortDirection = 'asc';

    }


    this.filteredEmployees.sort(
      (a: Employee, b: Employee) => {

        let valueA: any;

        let valueB: any;


        switch (column) {

          case 'id':

            valueA = a.id ?? 0;

            valueB = b.id ?? 0;

            break;


          case 'fname':

            valueA =
              a.fname.toLowerCase();

            valueB =
              b.fname.toLowerCase();

            break;


          case 'lname':

            valueA =
              a.lname.toLowerCase();

            valueB =
              b.lname.toLowerCase();

            break;


          case 'email':

            valueA =
              a.email.toLowerCase();

            valueB =
              b.email.toLowerCase();

            break;


          case 'salary':

            valueA = a.salary;

            valueB = b.salary;

            break;


          case 'department':

            valueA =
              a.department.toLowerCase();

            valueB =
              b.department.toLowerCase();

            break;


          case 'designation':

            valueA =
              a.designation.toLowerCase();

            valueB =
              b.designation.toLowerCase();

            break;


          case 'joiningDate':

            valueA = a.joiningDate;

            valueB = b.joiningDate;

            break;


          default:

            return 0;

        }


        if (valueA < valueB) {

          return this.sortDirection === 'asc'
            ? -1
            : 1;

        }


        if (valueA > valueB) {

          return this.sortDirection === 'asc'
            ? 1
            : -1;

        }


        return 0;

      }
    );


    this.currentPage = 1;

    this.updatePagination();

  }


  // ==========================================
  // SORT ICON
  // ==========================================

  getSortIcon(column: string): string {

    if (this.sortColumn !== column) {

      return '↕';

    }


    return this.sortDirection === 'asc'
      ? '↑'
      : '↓';

  }


  // ==========================================
  // PAGINATION
  // ==========================================

  updatePagination(): void {

    this.totalPages =
      Math.max(
        1,
        Math.ceil(
          this.filteredEmployees.length /
          this.pageSize
        )
      );


    if (
      this.currentPage >
      this.totalPages
    ) {

      this.currentPage =
        this.totalPages;

    }


    const startIndex =
      (this.currentPage - 1) *
      this.pageSize;


    const endIndex =
      startIndex +
      this.pageSize;


    this.paginatedEmployees =
      this.filteredEmployees.slice(
        startIndex,
        endIndex
      );


    this.pageNumbers =
      Array.from(
        {
          length: this.totalPages
        },
        (_, index) => index + 1
      );

  }


  // ==========================================
  // PAGE NAVIGATION
  // ==========================================

  goToPage(page: number): void {

    if (
      page < 1 ||
      page > this.totalPages
    ) {

      return;

    }


    this.currentPage = page;

    this.updatePagination();

  }


  previousPage(): void {

    if (this.currentPage > 1) {

      this.currentPage--;

      this.updatePagination();

    }

  }


  nextPage(): void {

    if (
      this.currentPage <
      this.totalPages
    ) {

      this.currentPage++;

      this.updatePagination();

    }

  }


  // ==========================================
  // PAGINATION INFO
  // ==========================================

  get startItem(): number {

    if (
      this.filteredEmployees.length === 0
    ) {

      return 0;

    }


    return (
      (this.currentPage - 1) *
      this.pageSize
    ) + 1;

  }


  get endItem(): number {

    return Math.min(
      this.currentPage *
      this.pageSize,
      this.filteredEmployees.length
    );

  }


  // ==========================================
  // FORM
  // ==========================================

  cancelForm(): void {

    this.showForm = false;

    this.editMode = false;

    this.resetForm();

    this.errorMessage = '';

  }


  resetForm(): void {

    this.newEmployee = {

      fname: '',
      lname: '',
      email: '',
      salary: 0,
      department: '',
      designation: '',
      joiningDate: ''

    };

  }


  // ==========================================
  // SUCCESS MESSAGE
  // ==========================================

  showSuccessMessage(
    message: string
  ): void {

    this.successMessage = message;


    setTimeout(() => {

      this.successMessage = '';

      this.cdr.detectChanges();

    }, 3000);

  }


  // ==========================================
  // API ERROR HANDLING
  // ==========================================

  handleApiError(error: any): void {

    if (
      error?.status === 409
    ) {

      this.errorMessage =
        error?.error?.message ??
        'An employee with this email already exists.';

      return;

    }


    if (
      error?.status === 400
    ) {

      this.errorMessage =
        error?.error?.message ??
        'Please check the entered information.';

      return;

    }


    if (
      error?.status === 404
    ) {

      this.errorMessage =
        error?.error?.message ??
        'Employee was not found.';

      return;

    }


    this.errorMessage =
      'Something went wrong. Please try again.';

  }


  // ==========================================
  // TRACK EMPLOYEES
  // ==========================================

  trackByEmployeeId(
    index: number,
    employee: Employee
  ): number {

    return employee.id ?? index;

  }

}