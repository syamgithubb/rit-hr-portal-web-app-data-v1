import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Added for ngModel
import { MaterialModule } from '../../../shared/ui/material.module';
import { PrimeNgImportsModule } from '../../../shared/ui/primeng.module';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule, MaterialModule, PrimeNgImportsModule, RouterModule, FormsModule],
    templateUrl: './employee-list.component.html',
    styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
    employees = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            type: 'Full Time',
            workLocation: 'New York',
            mobileNumber: '1234567890',
            startDate: '1/15/24'
        },
        {
            id: 2,
            firstName: 'Jane',
            lastName: 'Marie Smith',
            type: 'Part Time',
            workLocation: 'Los Angeles',
            mobileNumber: '0987654321',
            startDate: '2/20/24'
        },
        {
            id: 3,
            firstName: 'Robert',
            lastName: 'Johnson',
            type: 'Contract',
            workLocation: 'Chicago',
            mobileNumber: '1122334455',
            startDate: '3/10/24'
        },
        {
            id: 4,
            firstName: 'Emily',
            lastName: 'Davis',
            type: 'Full Time',
            workLocation: 'Remote',
            mobileNumber: '5566778899',
            startDate: '4/05/24'
        },
        {
            id: 5,
            firstName: 'Michael',
            lastName: 'Brown',
            type: 'Full Time',
            workLocation: 'Austin',
            mobileNumber: '6677889900',
            startDate: '5/12/24'
        }
    ];

    // Filters from Sketch
    filters = {
        global: '',
        id: '',
        firstName: '',
        lastName: '',
        project: ''
    };

    projects = [
        { label: 'Project A', value: 'A' },
        { label: 'Project B', value: 'B' },
        { label: 'Internal', value: 'Internal' }
    ];

    ngOnInit() { }
}
