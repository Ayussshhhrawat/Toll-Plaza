import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TollRecord, NewEntryPayload } from '../interfaces/toll-record.interface';

@Injectable({
  providedIn: 'root'
})
export class TollService {

  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // GET /logs — fetch all toll records
  getLogs(): Observable<TollRecord[]> {
    return this.http.get<TollRecord[]>(`${this.apiUrl}/logs`);
  }

  // POST /logs — add a new vehicle entry
  addLog(payload: NewEntryPayload): Observable<TollRecord> {
    return this.http.post<TollRecord>(`${this.apiUrl}/logs`, payload);
  }

  // PATCH /logs/:id — update status of a record
  updateStatus(id: number, status: string): Observable<TollRecord> {
    return this.http.patch<TollRecord>(`${this.apiUrl}/logs/${id}`, { status });
  }
}
