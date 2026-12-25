import { Component } from '@angular/core';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';

export type monthlyChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'stroke'
    | 'fill'
    | 'tooltip'
  >
>;

@Component({
  selector: 'app-monthly-earnings',
  imports: [ChartComponent, MaterialModule, TablerIconComponent],
  templateUrl: './monthly-earnings.component.html',
})
export class AppMonthlyEarningsComponent {
  readonly monthlyChart: monthlyChart = {
    chart: {
      id: "sparkline3",
      type: "area",
      height: 60,
      sparkline: {
        enabled: true,
      },
      group: "sparklines",
      fontFamily: "inherit",
      foreColor: "#adb0bb",
    },
    series: [
      {
        name: "Earnings",
        color: "var(--mat-sys-secondary)",
        data: [25, 66, 20, 40, 12, 58, 20],
      },
    ],
    stroke: {
      curve: "smooth",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0,
        inverseColors: false,
        // ApexCharts applies this to both the colour and the gradient stop (0.39 * 0.39 = 0.15)
        opacityFrom: 0.39,
        opacityTo: 0,
        stops: [20, 180],
      },
      opacity: 0.5,
    },
    tooltip: {
      theme: "dark",
      fixed: {
        enabled: true,
        position: "right",
      },
      x: {
        show: false,
      },
    },
  };
}
