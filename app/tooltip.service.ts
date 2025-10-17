import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TooltipService {
  private map: { [key: string]: string } = { firstName: 'ABC', lastName: 'XYZ' };

  getData(key) {
    let map = { firstName: 'ABC', lastName: 'XYZ' };
    return map[key];
  }
}
