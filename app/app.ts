import { Component } from '@angular/core';

@Component({
  selector: 'my-app',
  styleUrls: ['app.css'],
  templateUrl: 'app.html',
})
export class MyApp {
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
