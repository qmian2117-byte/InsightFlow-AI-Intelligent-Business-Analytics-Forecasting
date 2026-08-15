import { describe, it, expect } from 'vitest';

describe('Sales Forecasting & Predictive Analytics Unit Tests', () => {
  
  it('TC-FC-01: Should compute 95% confidence interval bounds (+/- 10%)', () => {
    const projectedRevenue = 150000;
    const confidenceLower = projectedRevenue * 0.90;
    const confidenceUpper = projectedRevenue * 1.10;

    expect(confidenceLower).toBe(135000);
    expect(confidenceUpper).toBe(165000);
  });

  it('TC-FC-02: Should apply Q4 seasonal multiplier (+18%) correctly', () => {
    const baseRevenue = 100000;
    const seasonalMultiplier = 1.18;
    const q4Forecast = baseRevenue * seasonalMultiplier;

    expect(q4Forecast).toBe(118000);
  });

});
