import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimeNgImportsModule } from '../../shared/ui/primeng.module';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, PrimeNgImportsModule, ChartModule],
  template: `
    <div class="page-container fade-in-up">
      <div class="flex justify-content-between align-items-center mb-5">
        <div>
           <h1 class="text-3xl font-bold text-gray-800 m-0">HR Reports</h1>
           <p class="text-secondary mt-1">Detailed analytics and performance metrics</p>
        </div>
        <button pButton label="Export CSV" icon="pi pi-download" class="p-button-outlined"></button>
      </div>

      <div class="grid">
        <div class="col-12 md:col-6 lg:col-4">
           <div class="glass-card p-4">
             <h3 class="text-lg font-semibold mb-3">Hiring Trends</h3>
             <p-chart type="line" [data]="lineData" [options]="chartOptions" height="250px"></p-chart>
           </div>
        </div>
         <div class="col-12 md:col-6 lg:col-4">
           <div class="glass-card p-4">
             <h3 class="text-lg font-semibold mb-3">Attrition Rate</h3>
             <p-chart type="bar" [data]="barData" [options]="chartOptions" height="250px"></p-chart>
           </div>
        </div>
         <div class="col-12 md:col-6 lg:col-4">
           <div class="glass-card p-4">
             <h3 class="text-lg font-semibold mb-3">Employee Satisfaction</h3>
             <p-chart type="radar" [data]="radarData" [options]="chartOptions" height="250px"></p-chart>
           </div>
        </div>
      </div>
    </div>
  `
})
export class ReportsComponent {
  lineData: any;
  barData: any;
  radarData: any;
  chartOptions: any;

  constructor() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

    this.lineData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Applications',
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          borderColor: '#F37021',
          tension: 0.4
        },
        {
          label: 'Hired',
          data: [28, 48, 40, 19, 86, 27, 90],
          fill: false,
          borderColor: '#0054A6',
          tension: 0.4
        }
      ]
    };

    this.barData = {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: [{
        label: 'Attrition %',
        data: [5, 2, 3, 1],
        backgroundColor: ['rgba(239, 68, 68, 0.7)', 'rgba(239, 68, 68, 0.5)', 'rgba(239, 68, 68, 0.6)', 'rgba(239, 68, 68, 0.4)'],
        borderRadius: 6
      }]
    };

    this.radarData = {
      labels: ['Work/Life', 'Growth', 'Management', 'Compensation', 'Culture'],
      datasets: [
        {
          label: '2025 Survey',
          borderColor: '#10B981',
          pointBackgroundColor: '#10B981',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#10B981',
          data: [65, 59, 90, 81, 85]
        }
      ]
    };

    this.chartOptions = {
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          labels: {
            color: textColor
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: textColorSecondary
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        },
        y: {
          ticks: {
            color: textColorSecondary
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        }
      }
    };
  }
}
