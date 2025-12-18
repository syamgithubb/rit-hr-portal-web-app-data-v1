import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EmployeeDTO } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    constructor() { }

    getEmployee(id: number): Observable<EmployeeDTO | undefined> {
        // Mock implementation
        return of(undefined);
    }

    createEmployee(employee: EmployeeDTO): Observable<EmployeeDTO> {
        console.log('Creating employee', employee);
        return of(employee);
    }

    updateEmployee(id: number, employee: EmployeeDTO): Observable<EmployeeDTO> {
        console.log('Updating employee', id, employee);
        return of(employee);
    }
}
