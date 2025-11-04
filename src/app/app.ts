import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  anotherItem: boolean;
  captcha: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('form');
  
  formData: FormData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    anotherItem: false,
    captcha: ''
  };

  captchaText: string = '';
  isSubmitted: boolean = false;

  constructor() {
    this.generateCaptcha();
  }

  generateCaptcha(): void {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    
    for (let i = 0; i < 6; i++) {
      captcha += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    
    this.captchaText = captcha;
    this.formData.captcha = ''; // Clear captcha input when generating new one
  }

  isCaptchaInvalid(): boolean {
    return this.formData.captcha !== this.captchaText;
  }

  onSubmit(): void {
    // Mark all fields as touched to show validation errors
    if (this.isCaptchaInvalid()) {
      return;
    }

    // Simulate form submission
    console.log('Form submitted:', this.formData);
    
    this.isSubmitted = true;
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      anotherItem: false,
      captcha: ''
    };
    this.generateCaptcha();
    this.isSubmitted = false;
  }
}