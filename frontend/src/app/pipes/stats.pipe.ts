import { Pipe, PipeTransform } from '@angular/core';
import { TollRecord } from '../interfaces/toll-record.interface';

@Pipe({ name: 'violationCount' })
export class ViolationCountPipe implements PipeTransform {
  transform(logs: TollRecord[]): number {
    return logs.filter(l => l.status === 'Violation').length;
  }
}

@Pipe({ name: 'totalRevenue' })
export class TotalRevenuePipe implements PipeTransform {
  transform(logs: TollRecord[]): string {
    const total = logs.reduce((sum, l) => sum + l.tollFee, 0);
    return total.toFixed(2);
  }
}
