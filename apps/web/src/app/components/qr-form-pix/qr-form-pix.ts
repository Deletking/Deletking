import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-qr-form-pix',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="form-group">
        <label for="pixCode">Pix "Copia e Cola" String</label>
        <textarea id="pixCode" formControlName="pixCode" class="form-control" rows="4" placeholder="00020126580014br.gov.bcb.pix..."></textarea>
      </div>
    </form>
  `,
  styles: [`
    .form-group { margin-bottom: 1rem; }
    .form-control { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
  `]
})
export class QrFormPixComponent {
  form: FormGroup;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      pixCode: ['', Validators.required]
    });

    this.form.valueChanges.subscribe(val => {
      this.valueChange.emit(val.pixCode);
    });
  }
}
