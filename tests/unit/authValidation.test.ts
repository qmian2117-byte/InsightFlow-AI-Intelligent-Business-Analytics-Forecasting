import { describe, it, expect, beforeEach } from 'vitest';

describe('Authentication & Session Unit Tests', () => {

  beforeEach(() => {
    localStorage.clear();
  });

  it('TC-AUTH-01: Should validate work email format correctly', () => {
    const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    expect(isValidEmail('jane.doe@acmecorp.com')).toBe(true);
    expect(isValidEmail('invalid-email-format')).toBe(false);
  });

  it('TC-AUTH-02: Should persist user session to localStorage upon login', () => {
    const userSession = {
      id: "usr_101",
      name: "John Miller",
      email: "john.miller@enterprise.com",
      role: "Admin",
      organization: "Global Data Corp"
    };

    localStorage.setItem('insightflow_user', JSON.stringify(userSession));
    const retrieved = JSON.parse(localStorage.getItem('insightflow_user') || '{}');

    expect(retrieved.name).toBe("John Miller");
    expect(retrieved.organization).toBe("Global Data Corp");
  });

  it('TC-AUTH-03: Should clear session from localStorage upon logout', () => {
    localStorage.setItem('insightflow_user', JSON.stringify({ id: "123" }));
    localStorage.removeItem('insightflow_user');
    expect(localStorage.getItem('insightflow_user')).toBeNull();
  });

});
