import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MaterialModule } from '../../../shared/ui/material.module';
import { PrimeNgImportsModule } from '../../../shared/ui/primeng.module';
import { EmployeeDTO, EmployeeTypeEnum, EmployeeModeEnum, BandEnum } from '../../../core/models/employee.model';
import { MenuItem } from 'primeng/api';

@Component({
    selector: 'app-employee-detail',
    standalone: true,
    imports: [CommonModule, MaterialModule, PrimeNgImportsModule, RouterModule],
    templateUrl: './employee-detail.component.html',
    styleUrls: ['./employee-detail.component.scss']
})
export class EmployeeDetailComponent implements OnInit {
    employeeId: number | null = null;
    employee: EmployeeDTO | undefined;
    items: MenuItem[] | undefined;
    home: MenuItem | undefined;

    // Mock Data for Demo (Expanded)
    mockEmployee: EmployeeDTO = {
        id: 101,
        firstName: 'Krishna',
        middleName: 'Kumar',
        lastName: 'Vemulapalli',
        employeeType: EmployeeTypeEnum.FTE,
        employeeMode: EmployeeModeEnum.ONSITE_HYBRID,
        band: BandEnum._3,
        title: { id: 1, name: 'Senior Java Developer' },
        workLocation: 'New York',
        email: 'krishna.v@company.com',
        mobileNumber: '+1 987 654 3210',
        startDate: '2023-01-15',
        education: {
            degree: 'Master of Computer Science',
            passoutYear: '2018',
            percentage: '88%'
        },
        hikes: [
            { oldSalary: 85000, newSalary: 95000, hikePercentage: 11.7, hikeDate: '2024-01-01', reason: 'Annual Appraisal' }
        ],
        skills: [
            { name: 'Angular' }, { name: 'Java Spring Boot' }, { name: 'PostgreSQL' }, { name: 'Microservices' }
        ],
        currentSow: {
            positionName: 'Lead Developer',
            department: 'Engineering',
            year: '2024',
            position: { title: 'Technical Lead' }
        },
        assignedVendor: {
            name: 'TechSolutions Inc',
            number: 'V-2024-001',
            city: 'Austin',
            state: 'TX',
            country: 'USA',
            purchaseOrders: [
                { startDate: '2024-01-01', endDate: '2024-12-31', net: 150000, discount: 0 }
            ]
        }
    };

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.items = [{ label: 'Employees', routerLink: '/employees' }, { label: 'Employee Details' }];
        this.home = { icon: 'pi pi-home', routerLink: '/' };

        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.employeeId = +id;
                this.loadEmployeeData(this.employeeId);
            }
        });
    }

    loadEmployeeData(id: number) {
        // In real app, call service. For now, use mock.
        this.employee = this.mockEmployee;

        // Update breadcrumb with name
        if (this.employee) {
            this.items = [
                { label: 'Employees', routerLink: '/employees' },
                { label: `${this.employee.firstName} ${this.employee.lastName}` }
            ];
        }
    }
}
