import { describe, expect, it } from 'vitest';
import { customerRows, supplierRows, invoiceTotal, invoiceValid, stockValue } from '../lib/setup-details';
describe('opening detail preview', () => {
  it('reconciles the customer screenshot total to three decimals', () => { expect(invoiceTotal(customerRows)).toBe(9194.510); });
  it('reconciles the supplier screenshot total to three decimals', () => { expect(invoiceTotal(supplierRows)).toBe(8386.760); });
  it('rejects an incomplete manual invoice', () => { expect(invoiceValid({...customerRows[0]!, name: ''})).toBe(false); expect(invoiceValid(customerRows[0]!)).toBe(true); });
  it('values stock as quantity multiplied by unit cost', () => { expect(stockValue(8, 13.125)).toBe(105); });
});
