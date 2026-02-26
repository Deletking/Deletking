import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-qr-form-whatsapp',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="form-group">
        <label for="phone">Phone Number (with country code)</label>
        <input id="phone" type="text" formControlName="phone" class="form-control" placeholder="5511999999999">
      </div>
      <div class="form-group">
        <label for="message">Message (optional)</label>
        <textarea id="message" formControlName="message" class="form-control" placeholder="Hello!"></textarea>
      </div>
    </form>
  `,
  styles: [`
    .form-group { margin-bottom: 1rem; }
    .form-control { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
  `]
})
export class QrFormWhatsappComponent {
  form: FormGroup;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      phone: ['', Validators.required],
      message: ['']
    });

    this.form.valueChanges.subscribe(val => {
      if (val.phone) {
        const url = `https://wa.me/${val.phone}?text=${encodeURIComponent(val.message || '')}`;
        this.valueChange.emit(url);
      } else {
        this.valueChange.emit('');
      }
    });
  }
}
