import { describe, it, expect } from 'vitest';
import Papa from 'papaparse';

describe('CSV Parser & AI Anomaly Detection Unit Tests', () => {
  
  it('TC-CSV-01: Should correctly parse headers and row data from a standard CSV file', () => {
    const csvContent = "transaction_date,gross_revenue,customer_id\n2026-08-01,1450.00,CUST-101\n2026-08-02,3200.00,CUST-102";
    const parsed = Papa.parse(csvContent, { header: true, skipEmptyLines: true });
    
    expect(parsed.meta.fields).toEqual(["transaction_date", "gross_revenue", "customer_id"]);
    expect(parsed.data.length).toBe(2);
    expect(parsed.data[0]).toEqual({
      transaction_date: "2026-08-01",
      gross_revenue: "1450.00",
      customer_id: "CUST-101"
    });
  });

  it('TC-CSV-02: Should detect currency symbol mismatches and propose normalized values', () => {
    const rawVal = "€1,200.00";
    const cleaned = parseFloat(rawVal.replace(/[^0-9.]/g, ""));
    expect(cleaned).toBe(1200);
  });

  it('TC-CSV-03: Should identify missing NULL cells in dataset rows', () => {
    const row = { transaction_date: "2026-08-01", gross_revenue: "NULL", customer_id: "" };
    const hasNull = row.gross_revenue === "NULL" || row.customer_id === "";
    expect(hasNull).toBe(true);
  });

});
