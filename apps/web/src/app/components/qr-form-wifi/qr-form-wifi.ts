import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-qr-form-wifi',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="form-group">
        <label for="ssid">Network Name (SSID)</label>
        <input id="ssid" type="text" formControlName="ssid" class="form-control" placeholder="My WiFi">
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" type="password" formControlName="password" class="form-control" placeholder="password">
      </div>
      <div class="form-group">
        <label for="encryption">Encryption</label>
        <select id="encryption" formControlName="encryption" class="form-control">
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">None</option>
        </select>
      </div>
    </form>
  `,
  styles: [`
    .form-group { margin-bottom: 1rem; }
    .form-control { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
  `]
})
export class QrFormWifiComponent {
  form: FormGroup;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      ssid: ['', Validators.required],
      password: [''],
      encryption: ['WPA']
    });

    this.form.valueChanges.subscribe(val => {
      if (val.ssid) {
        const qrValue = `WIFI:S:${val.ssid};T:${val.encryption};P:${val.password};;`;
        this.valueChange.emit(qrValue);
      } else {
        this.valueChange.emit('');
      }
    });
  }
}
