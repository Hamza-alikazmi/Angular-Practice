import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee-crud',
  imports: [FormsModule],
  templateUrl: './employee-crud.html',
  styleUrl: './employee-crud.css',
})
export class EmployeeCrud implements OnInit {

  empObj: Employee = new Employee();

  empList = signal<Employee[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getAllEmployees();
  }


  // =========================
  // EDIT EMPLOYEE
  // =========================
  onEditEmployee(obj: Employee) {
    this.empObj = { ...obj };
  }


  // =========================
  // ADD EMPLOYEE
  // =========================
  OnSaveEmployee() {

    console.log('Employee Details:', this.empObj);

    this.http
      .post(
        'https://6a7c3cbba008c10e4cbf233d.mockapi.io/todo',
        this.empObj
      )
      .subscribe({

        next: (res: any) => {

          console.log('Employee Added:', res);

          this.getAllEmployees();

          alert('Employee added successfully!');

          // Reset form
          this.empObj = new Employee();
        },

        error: (err: any) => {
          console.error('Error adding employee:', err);
          alert('Error adding employee');
        }

      });
  }


  // =========================
  // GET ALL EMPLOYEES
  // =========================
  getAllEmployees() {

    this.http
      .get<Employee[]>(
        'https://6a7c3cbba008c10e4cbf233d.mockapi.io/todo'
      )
      .subscribe({

        next: (res: Employee[]) => {

          // Reverse without modifying original response
          this.empList.set([...res].reverse());

        },

        error: (err: any) => {

          console.error(
            'Error fetching employees:',
            err
          );

        }

      });
  }


  // =========================
  // UPDATE EMPLOYEE
  // =========================
  OnUpdateEmployee() {

    this.http
      .put(
        'https://6a7c3cbba008c10e4cbf233d.mockapi.io/todo/' +
        this.empObj.id,
        this.empObj
      )
      .subscribe({

        next: (res: any) => {

          console.log('Employee Updated:', res);

          this.getAllEmployees();

          alert('Employee Updated successfully!');

          // Reset form
          this.empObj = new Employee();
        },

        error: (err: any) => {

          console.error(
            'Error updating employee:',
            err
          );

          alert('Error updating employee');
        }

      });
  }


  // =========================
  // DELETE EMPLOYEE
  // =========================
  onDeleteEmployee(id: number) {

    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.http
      .delete(
        'https://6a7c3cbba008c10e4cbf233d.mockapi.io/todo/' +
        id
      )
      .subscribe({

        next: (res: any) => {

          console.log('Employee Deleted:', res);

          this.getAllEmployees();

          alert('Employee Deleted successfully!');

          // Reset form if the deleted employee
          // was currently being edited
          if (this.empObj.id === id) {
            this.empObj = new Employee();
          }

        },

        error: (err: any) => {

          console.error(
            'Error deleting employee:',
            err
          );

          alert('Error deleting employee');
        }

      });
  }
}


// =========================
// EMPLOYEE MODEL
// =========================
class Employee {

  id: number;
  name: string;
  position: string;
  department: string;

  constructor() {

    this.id = 0;
    this.name = '';
    this.position = '';
    this.department = '';

  }
}