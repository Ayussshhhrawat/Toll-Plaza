import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TollService } from '../../services/toll.service';
import { VehicleType, TollStatus } from '../../interfaces/toll-record.interface';

@Component({
  selector: 'app-new-entry-form',
  templateUrl: './new-entry-form.component.html',
  styleUrls: ['./new-entry-form.component.css']
})
export class NewEntryFormComponent {

  @Output() entryAdded = new EventEmitter<void>();

  entryForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  vehicleTypes: VehicleType[] = ['Car', 'Motorcycle', 'Truck', 'Official/Government'];
  statusOptions: TollStatus[] = ['Paid', 'Pending', 'Violation'];

  constructor(private fb: FormBuilder, private tollService: TollService) {
    this.entryForm = this.fb.group({
      licensePlate: ['', [Validators.required, Validators.minLength(4)]],
      vehicleType:  ['', Validators.required],
      status:       ['Pending', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.entryForm.invalid) return;

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.tollService.addLog(this.entryForm.value).subscribe({
      next: (record) => {
        this.successMessage = `Vehicle ${record.licensePlate} added! Fee: ${record.tollFee === 0 ? 'FREE' : '$' + record.tollFee.toFixed(2)} · Status: ${record.status}`;
        this.entryForm.reset({ status: 'Pending' });
        this.isSubmitting = false;
        this.entryAdded.emit();
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: () => {
        this.errorMessage = 'Failed to add entry. Make sure the backend is running.';
        this.isSubmitting = false;
      }
    });
  }

  get plateCtrl()  { return this.entryForm.get('licensePlate'); }
  get typeCtrl()   { return this.entryForm.get('vehicleType');  }
  get statusCtrl() { return this.entryForm.get('status');       }
}
