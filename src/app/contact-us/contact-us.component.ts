
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import emailjs from 'emailjs-com';

// Custom validator for meaningful messages

function meaningfulMessage(control: AbstractControl): ValidationErrors | null {

  const value = (control.value || '').trim().toLowerCase();

  if (!value) return null;

  const words = value.split(/\s+/);

  // At least 4 words
  if (words.length < 4) {
    return { meaningfulMessage: true };
  }

  // At least 20 characters
  if (value.length < 20) {
    return { meaningfulMessage: true };
  }

  // Reject words without vowels
  const invalidWords = words.filter((word: string) => {
    const cleanWord = word.replace(/[^a-z]/g, '');

    return cleanWord.length >= 3 && !/[aeiou]/.test(cleanWord);
  });

  if (invalidWords.length > 0) {
    return { meaningfulMessage: true };
  }

  // Reject excessive consonant sequences
  if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(value)) {
    return { meaningfulMessage: true };
  }

  // Reject repeated characters
  if (/(.)\1{3,}/i.test(value)) {
    return { meaningfulMessage: true };
  }

  // Require at least 3 distinct words
  const uniqueWords = new Set(words);

  if (uniqueWords.size < 3) {
    return { meaningfulMessage: true };
  }

  // Require a reasonable vowel-to-letter ratio
  const letters = value.match(/[a-z]/g) || [];
  const vowels = value.match(/[aeiou]/g) || [];

  if (letters.length > 0 && vowels.length / letters.length < 0.20) {
    return { meaningfulMessage: true };
  }

  return null;
}


@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {

  contactForm: FormGroup;
  submitted = false;
  success = false;
  error = false;
  loading = false;

  constructor(private fb: FormBuilder) {

    this.contactForm = this.fb.group({

      firstName: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/),
          Validators.maxLength(40)
        ]
      ],

      lastName: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/),
          Validators.maxLength(40)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(254)
        ]
      ],

      message: [
        '',
        [
          Validators.required,
          Validators.minLength(20),
          Validators.maxLength(1000),
          meaningfulMessage
        ]
      ],

      // Hidden honeypot field for bots
      website: ['']
    });
  }

  submitForm() {

    this.submitted = true;
    this.success = false;
    this.error = false;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Honeypot check
    if (this.contactForm.value.website) {
      return;
    }

    this.loading = true;

    emailjs.send(
      'service_pulcq45',
      'template_qdo24np',
      {
        first_name: this.contactForm.value.firstName,
        last_name: this.contactForm.value.lastName,
        email: this.contactForm.value.email,
        message: this.contactForm.value.message
      },
      'udGYRSa5y6aJvRn1J'
    )
    .then(() => {

      this.loading = false;
      this.success = true;
      this.contactForm.reset();
      this.submitted = false;

    })
    .catch(() => {

      this.loading = false;
      this.error = true;

    });
  }
}
