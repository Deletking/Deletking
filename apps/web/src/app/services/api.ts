import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProStatus, CreatePreferenceDto } from '@qr-pro/shared';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly apiUrl = 'http://localhost:3000'; // Replace with env in prod

  constructor(private http: HttpClient) {}

  getProStatus(deviceToken: string): Observable<ProStatus> {
    return this.http.get<ProStatus>(`${this.apiUrl}/me/status?deviceToken=${deviceToken}`);
  }

  createPreference(dto: CreatePreferenceDto): Observable<{ initPoint: string, preferenceId: string }> {
    return this.http.post<{ initPoint: string, preferenceId: string }>(`${this.apiUrl}/billing/create-preference`, dto);
  }
}
