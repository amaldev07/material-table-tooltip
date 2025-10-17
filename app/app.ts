import { Component } from '@angular/core';
import { TooltipService } from './tooltip.service';

@Component({
  selector: 'my-app',
  styleUrls: ['app.css'],
  templateUrl: 'app.html',
})
export class MyApp {
  constructor(private tooltipService: TooltipService) {}
  dataSource: any[] = [
    { firstName: 'John', lastName: 'Doe', age: 30 },
    { firstName: 'Mary', lastName: 'Smith', age: 35 },
  ];
  displayedColumns: string[] = ['firstName', 'lastName', 'age'];

  getTooltip(column, row) {
    return column + ' - ' + row[column];
  }
  getData(key) {
    let map = { firstName: 'ABC', lastName: 'XYZ' };
    return map[key];
  }
}
