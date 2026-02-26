import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-qr-form-url',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <div class="form-group">
        <label for="url">URL or Text</label>
        <input id="url" type="text" formControlName="url" class="form-control" placeholder="https://example.com">
      </div>
    </form>
  `,
  styles: [`
    .form-group { margin-bottom: 1rem; }
    .form-control { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
  `]
})
export class QrFormUrlComponent {
  form: FormGroup;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      url: ['', Validators.required]
    });

    this.form.valueChanges.subscribe(val => {
      this.valueChange.emit(val.url);
    });
  }
}
