/**
 * Password validation utility
 * Requirements for strong password:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character (!@#$%^&*)
 */

export interface PasswordStrength {
  score: number; // 0-4
  strength: 'weak' | 'fair' | 'good' | 'strong';
  feedback: string[];
}

export const validatePasswordStrength = (password: string): PasswordStrength => {
  const feedback: string[] = [];
  let score = 0;

  if (!password) {
    return {
      score: 0,
      strength: 'weak',
      feedback: ['Password is required'],
    };
  }

  // Check length
  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push('Password must be at least 8 characters');
  }

  // Check for uppercase
  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add at least one uppercase letter');
  }

  // Check for lowercase
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add at least one lowercase letter');
  }

  // Check for numbers
  if (/[0-9]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add at least one number');
  }

  // Check for special characters
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add at least one special character (!@#$%^&*)');
  }

  let strength: 'weak' | 'fair' | 'good' | 'strong' = 'weak';
  if (score >= 3 && score < 4) strength = 'fair';
  if (score >= 4 && score < 5) strength = 'good';
  if (score >= 5) strength = 'strong';

  return {
    score: Math.min(score, 4),
    strength,
    feedback,
  };
};

export const isPasswordStrong = (password: string): boolean => {
  const validation = validatePasswordStrength(password);
  return validation.strength === 'strong' || validation.strength === 'good';
};

export const getPasswordStrengthColor = (strength: string): string => {
  switch (strength) {
    case 'weak':
      return '#FF6B6B';
    case 'fair':
      return '#FFD93D';
    case 'good':
      return '#6BCB77';
    case 'strong':
      return '#4D96FF';
    default:
      return '#999';
  }
};
