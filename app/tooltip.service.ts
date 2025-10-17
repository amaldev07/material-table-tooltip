import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TooltipService {
  private map: { [key: string]: string } = { firstName: 'ABC', lastName: 'XYZ' };

  getTooltip(column: string, row: any): string {
    return column + ' - ' + row[column];
  }

  getData(key: string): string {
    return this.map[key];
  }
}
