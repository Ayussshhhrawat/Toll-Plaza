export type VehicleType = 'Car' | 'Motorcycle' | 'Truck' | 'Official/Government';
export type TollStatus  = 'Paid' | 'Pending' | 'Violation';

export interface TollRecord {
  id: number;
  licensePlate: string;
  vehicleType: VehicleType;
  timestamp: string;
  tollFee: number;
  status: TollStatus;
}

export interface NewEntryPayload {
  licensePlate: string;
  vehicleType: VehicleType;
  status: TollStatus;
}
