import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { TollService } from '../../services/toll.service';
import { TollRecord, VehicleType } from '../../interfaces/toll-record.interface';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  @Output() logsChanged = new EventEmitter<TollRecord[]>();

  allLogs: TollRecord[] = [];
  filteredLogs: TollRecord[] = [];
  isLoading = false;
  errorMessage = '';

  // Filters
  searchPlate = '';
  selectedVehicleType = '';

  vehicleTypes: VehicleType[] = ['Car', 'Motorcycle', 'Truck', 'Official/Government'];

  constructor(private tollService: TollService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.tollService.getLogs().subscribe({
      next: (data) => {
        this.allLogs = data;
        this.applyFilters();
        this.isLoading = false;
        this.logsChanged.emit([...this.allLogs]);
      },
      error: () => {
        this.errorMessage = 'Could not connect to backend. Make sure the server is running on port 3000.';
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredLogs = this.allLogs.filter(log => {
      const plateMatch = log.licensePlate
        .toLowerCase()
        .includes(this.searchPlate.toLowerCase());
      const typeMatch = this.selectedVehicleType
        ? log.vehicleType === this.selectedVehicleType
        : true;
      return plateMatch && typeMatch;
    });
  }

  onSearchChange(): void { this.applyFilters(); }
  onTypeFilterChange(): void { this.applyFilters(); }

  clearFilters(): void {
    this.searchPlate = '';
    this.selectedVehicleType = '';
    this.applyFilters();
  }

  getBadgeClass(status: string): string {
    const map: Record<string, string> = {
      'Paid': 'badge-paid',
      'Pending': 'badge-pending',
      'Violation': 'badge-violation'
    };
    return map[status] || '';
  }

  flagVehicle(log: TollRecord): void {
    const newStatus = log.status === 'Violation' ? 'Pending' : 'Violation';
    this.tollService.updateStatus(log.id, newStatus).subscribe({
      next: (updated) => {
        const idx = this.allLogs.findIndex(l => l.id === updated.id);
        if (idx !== -1) {
          // replace the object to trigger pipe re-evaluation
          this.allLogs = [
            ...this.allLogs.slice(0, idx),
            updated,
            ...this.allLogs.slice(idx + 1)
          ];
        }
        this.applyFilters();
        this.logsChanged.emit([...this.allLogs]);
      },
      error: () => {
        this.errorMessage = 'Failed to update status. Make sure the backend is running.';
      }
    });
  }

  formatFee(fee: number): string {
    return fee === 0 ? 'FREE' : `$${fee.toFixed(2)}`;
  }

  formatDate(ts: string): string {
    return new Date(ts).toLocaleString();
  }
}
