import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { MaterialModule } from '../../../shared/ui/material.module';
import { PrimeNgImportsModule } from '../../../shared/ui/primeng.module';
import { InputGroupModule } from 'primeng/inputgroup';
import { EmployeeService } from '../../../core/services/employee.service';
// We might need to create this or mock it
import { EmployeeTypeEnum, EmployeeModeEnum, BandEnum } from '../../../core/models/employee.model';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, InputGroupModule, MaterialModule, PrimeNgImportsModule, RouterModule],
    templateUrl: './employee-form.component.html',
    styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
sowYearControl: any;
passoutYearControl: any;
allowAlphanumericOnly($event: Event) {
throw new Error('Method not implemented.');
}

    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);

    employeeForm!: FormGroup;
    isEditMode = false;
    pageTitle = 'Create New Employee';

    employeeTypes = Object.values(EmployeeTypeEnum);
    employeeModes = Object.values(EmployeeModeEnum);
    bands = Object.values(BandEnum);
    fName = ' ';
    lastName = ' ';

    countryCodes = [
        { label: '+1 (USA)', value: '+1' },
        { label: '+91 (India)', value: '+91' },
        { label: '+44 (UK)', value: '+44' },
        { label: '+61 (Australia)', value: '+61' }
    ];

    onCountryChange(code: string) {
        const current = this.mobileControl?.value || '';
        const numberPart = current.replace(/^\+\d+\s*/, '');
        this.mobileControl?.setValue(`${code} ${numberPart}`);
    }

    get mobileControl() {
        return this.employeeForm.get('mobileNumber');
    }

    onMobileInput(event: Event) {
        const input = event.target as HTMLInputElement;

        // keep digits only & max 10
        const digits = input.value.replace(/\D/g, '').slice(0, 10);
        const code = this.mobileControl?.value?.split(' ')[0] || '+1';

        this.mobileControl?.setValue(`${code} ${digits}`, {
            emitEvent: false
        });
    }

    // ---------------- CUSTOM VALIDATORS ----------------

onlyAlphabetsValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const isValid = /^[a-zA-Z\s]*$/.test(value);
    return isValid ? null : { onlyAlphabets: true };
}

    onlyNumberValidator(control: AbstractControl): ValidationErrors | null {
        const value = control.value || '';
        const isValid = /^\d+$/.test(value);
        return isValid ? null : { onlyNumbers: true };
    }

    onlyAlphaNumericValidator(control: AbstractControl): ValidationErrors | null {
        const value = control.value || '';
        const isValid = /^[a-zA-Z0-9\s]*$/.test(value);
        return isValid ? null : { onlyAlphaNumeric: true };
    }

    // ---------------- INPUT HANDLERS ----------------

    limitToTenDigits(event: Event) {
        const input = event.target as HTMLInputElement;

        // Remove non-digits
        input.value = input.value.replace(/\D/g, '');

        // Limit to 10 digits
        if (input.value.length > 10) {
            input.value = input.value.slice(0, 10);
        }

        // Update form control value
        this.vendorNumberControl?.setValue(input.value, { emitEvent: false });

        this.mobileNumberControl?.setValue(input.value, { emitEvent: false });

        this.firstNameControl?.setValue(input.value, { emitEvent: false });

        this.lastNameControl?.setValue(input.value, { emitEvent: false });
    }

    limitToFourDigits(event: Event) {
        const input = event.target as HTMLInputElement;

        // Remove non-digits
        input.value = input.value.replace(/\D/g, '');

        // Limit to 4 digits
        if (input.value.length > 4) {
            input.value = input.value.slice(0, 4);
        }

        // Update form control value
        this.vendorNumberControl?.setValue(input.value, { emitEvent: false });
    }

    get mobileGroup() {
        return this.employeeForm.get('mobile') as FormGroup;
    }

    get mobileCodeControl() {
        return this.employeeForm.get('countryCode');
    }

    get mobileNumberControl() {
        return this.employeeForm.get('number');
    }

   

    allowOnlyDigits(event: Event) {
        const input = event.target as HTMLInputElement;
        input.value = input.value.replace(/\D/g, '');
        this.mobileNumberControl?.setValue(input.value, { emitEvent: false });
        this.vendorNumberControl?.setValue(input.value, { emitEvent: false });
    }

    // ---------------- FORM INITIALIZATION ----------------

    constructor() {
        this.employeeForm = this.fb.group({

            firstName: ['', Validators.required,
                            Validators.minLength(5),
                            this.onlyAlphabetsValidator],
            middleName: [''],
            lastName: ['', Validators.required, Validators.minLength(5) ,this.onlyAlphabetsValidator],
            email: ['', [Validators.required, Validators.email]],
            mobileNumber: ['', Validators.required,
                Validators.minLength(10),
                Validators.maxLength(10),
                this.onlyNumberValidator],
            workLocation: [''],

            employeeType: [EmployeeTypeEnum.FTE],
            employeeMode: [EmployeeModeEnum.ONSITE_HYBRID],
            band: [BandEnum._1],
            startDate: [new Date()],

            currentSow: this.fb.group({
                positionName: [''],
                department: [''],
                year: ['2025']
            }),

            assignedVendor: this.fb.group({
                name: [
                    '',
                    [
                        Validators.required,
                        Validators.minLength(5),
                        this.onlyAlphabetsValidator   // ✅ KEY FIX
                    ]
                ],

                number: [
                    '',
                    [
                        Validators.required,
                        Validators.minLength(10),
                        Validators.maxLength(10),
                        this.onlyNumberValidator,

                    ]
                ],

                city: [''],
                state: ['']
            }),

            education: this.fb.group({
                degree: [''],
                passoutYear: [''],
                percentage: ['']
            }),

            hikes: this.fb.array([]),
            skills: this.fb.array([])
        });
    }

    // ---------------- GETTERS ----------------

    get hikesArray(): FormArray {
        return this.employeeForm.get('hikes') as FormArray;
    }

    get skillsArray(): FormArray {
        return this.employeeForm.get('skills') as FormArray;
    }

    get vendorNameControl() {
        return this.employeeForm.get('assignedVendor.name');
    }

    get vendorNumberControl() {
        return this.employeeForm.get('assignedVendor.number');
    }

    get firstNameControl() {
        return this.employeeForm.get('firstName');
    }

    get lastNameControl() {
        return this.employeeForm.get('lastName');
    }

    

    // ---------------- LIFECYCLE ----------------

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.pageTitle = 'Edit Employee';
        } else {
            this.addSkill();
        }
    }

    // ---------------- FORM ARRAY METHODS ----------------

    addHike() {
        this.hikesArray.push(
            this.fb.group({
                hikeDate: [new Date()],
                oldSalary: [0],
                newSalary: [0],
                hikePercentage: [0],
                reason: ['']
            })
        );
    }

    removeHike(index: number) {
        this.hikesArray.removeAt(index);
    }

    addSkill() {
        this.skillsArray.push(
            this.fb.group({
                name: ['', Validators.required]
            })
        );
    }

    removeSkill(index: number) {
        this.skillsArray.removeAt(index);
    }

    // ---------------- SUBMIT ----------------

    onSubmit() {
        if (this.employeeForm.valid) {
            console.log('Form Submitted', this.employeeForm.value);
            this.router.navigate(['/employees']);
        } else {
            this.employeeForm.markAllAsTouched();
        }
    }
}

