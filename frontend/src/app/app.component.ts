import { Component, ViewChild } from '@angular/core';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TollRecord } from './interfaces/toll-record.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  @ViewChild('dashboard') dashboard!: DashboardComponent;

  showForm = false;
  logs: TollRecord[] = [];

  onLogsChanged(logs: TollRecord[]): void {
    this.logs = logs;
  }

  onEntryAdded(): void {
    this.showForm = false;
    this.dashboard.loadLogs();
  }

  onOverlayClick(): void {
    this.showForm = false;
  }
}
