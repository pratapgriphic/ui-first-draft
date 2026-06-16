export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPasscode(passcode: string): boolean {
  return /^\d{4}$/.test(passcode);
}
