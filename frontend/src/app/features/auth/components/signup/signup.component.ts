import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['../login/login.component.scss']
})
export class SignupComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  get nameCtrl() { return this.form.get('name')!; }
  get emailCtrl() { return this.form.get('email')!; }
  get passwordCtrl() { return this.form.get('password')!; }
  get confirmPasswordCtrl() { return this.form.get('confirmPassword')!; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.passwordCtrl.value !== this.confirmPasswordCtrl.value) {
      this.error = 'Password and confirm password must match';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.auth.signup({
      name: this.nameCtrl.value,
      email: this.emailCtrl.value,
      password: this.passwordCtrl.value
    }).subscribe({
      next: res => {
        this.loading = false;
        this.success = res.message || 'Account created successfully. Please sign in.';
        this.form.reset();
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.error || 'Signup failed';
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
