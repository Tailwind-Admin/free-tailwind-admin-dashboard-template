import { Component } from '@angular/core';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';

export type yearlyChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'colors'
    | 'plotOptions'
    | 'stroke'
    | 'dataLabels'
    | 'legend'
    | 'responsive'
    | 'tooltip'
  >
>;

@Component({
  selector: 'app-yearly-breakup',
  imports: [MaterialModule, ChartComponent, TablerIconComponent],
  templateUrl: './yearly-breakup.component.html',
})
export class AppYearlyBreakupComponent {
  readonly yearlyChart: yearlyChart = {
    series: [38, 40, 25],

    chart: {
      type: 'donut',
      fontFamily: "inherit",
      foreColor: '#adb0bb',
      toolbar: {
        show: false,
      },
      height: 130,
    },
    colors: ["var(--mat-sys-primary)", "#ECF2FF", "var(--mat-sys-secondary)"],
    plotOptions: {
      pie: {
        startAngle: 0,
        endAngle: 360,
        donut: {
          size: '75%',
          background: 'transparent',
        },
      },
    },
    stroke: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    responsive: [
      {
        breakpoint: 991,
        options: {
          chart: {
            width: 120,
          },
        },
      },
    ],
    tooltip: {
      enabled: false,
    },
  };
}
