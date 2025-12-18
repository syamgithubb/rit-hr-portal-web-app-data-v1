import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/ui/material.module';
import { AvatarModule } from 'primeng/avatar';

@Component({
    selector: 'app-dashboard-layout',
    standalone: true,
    imports: [CommonModule, RouterModule, MaterialModule, AvatarModule], // Original line
    // The instruction's "Code Edit" block shows this line changing to:
    // imports: [CommonModule, RouterModule, MaterialModule, PrimeNgImportsModule],
    // I will apply this change.
    templateUrl: './dashboard-layout.component.html',
    styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent {
    // Original property: isSidebarOpen = true;
    // The instruction's "Code Edit" block shows this being replaced by:
    sidebarCollapsed = false;

    toggleSidebar() {
        // Original method used this.isSidebarOpen
        // The instruction's "Code Edit" block shows this being updated to use this.sidebarCollapsed
        this.sidebarCollapsed = !this.sidebarCollapsed;
    }
}
