/**
 * Validation Utilities
 * Location: Input validation, email validation, password strength check
 */

import { VALIDATION_RULES } from '../constants/strings';

export class Validators {
  static isValidEmail(email: string): boolean {
    return VALIDATION_RULES.EMAIL_REGEX.test(email);
  }

  static isValidPassword(password: string): boolean {
    return password.length >= VALIDATION_RULES.PASSWORD_MIN_LENGTH;
  }

  static isValidPhone(phone: string): boolean {
    return VALIDATION_RULES.PHONE_REGEX.test(phone);
  }

  static isValidName(name: string): boolean {
    return name.trim().length >= VALIDATION_RULES.NAME_MIN_LENGTH;
  }

  static passwordsMatch(password: string, confirmPassword: string): boolean {
    return password === confirmPassword;
  }

  static getPasswordStrength(password: string): 'weak' | 'medium' | 'strong' {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 1) return 'weak';
    if (strength === 2) return 'medium';
    return 'strong';
  }
}
