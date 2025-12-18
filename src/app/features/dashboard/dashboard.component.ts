import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/ui/material.module';
import { PrimeNgImportsModule } from '../../shared/ui/primeng.module';
import { ChartModule } from 'primeng/chart';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, MaterialModule, PrimeNgImportsModule, ChartModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
    metrics = [
        { title: 'Total Employees', value: '1,240', icon: 'pi pi-users', color: 'blue' },
        { title: 'New Joiners', value: '45', icon: 'pi pi-user-plus', color: 'green' },
        { title: 'Attrition', value: '1.2%', icon: 'pi pi-chart-line', color: 'orange' },
        { title: 'Open Positions', value: '12', icon: 'pi pi-briefcase', color: 'purple' }
    ];

    barData: any;
    barOptions: any;
    doughnutData: any;
    doughnutOptions: any;

    ngOnInit() {
        this.initChart();
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.barData = {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
            datasets: [
                {
                    label: 'Active Projects',
                    data: [12, 19, 3, 5, 2, 3, 15],
                    backgroundColor: [
                        'rgba(243, 112, 33, 0.8)', // RIT Orange
                        'rgba(0, 84, 166, 0.8)',   // RIT Blue
                        'rgba(16, 185, 129, 0.8)', // Emerald
                        'rgba(243, 112, 33, 0.6)',
                        'rgba(0, 84, 166, 0.6)',
                        'rgba(16, 185, 129, 0.6)',
                        'rgba(243, 112, 33, 0.4)'
                    ],
                    borderColor: 'transparent',
                    borderWidth: 0,
                    borderRadius: 8,
                    barThickness: 30
                }
            ]
        };

        this.barOptions = {
            plugins: {
                legend: {
                    labels: { color: textColor, font: { family: 'Outfit', size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: textColorSecondary },
                    grid: { color: 'rgba(226, 232, 240, 0.5)', drawBorder: false }
                },
                x: {
                    ticks: { color: textColorSecondary },
                    grid: { display: false }
                }
            },
            maintainAspectRatio: false
        };

        this.doughnutData = {
            labels: ['Engineering', 'Sales', 'HR'],
            datasets: [
                {
                    data: [300, 50, 100],
                    backgroundColor: [
                        '#F37021', // RIT Orange
                        '#0054A6', // RIT Blue
                        '#CBD5E1'  // Slate (Neutral)
                    ],
                    hoverBackgroundColor: [
                        '#D85A0D',
                        '#003D7A',
                        '#94A3B8'
                    ],
                    borderWidth: 0
                }
            ]
        };

        this.doughnutOptions = {
            cutout: '60%',
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            maintainAspectRatio: false
        };
    }
}
