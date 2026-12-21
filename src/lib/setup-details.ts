export type InvoiceRow = { id: number; name: string; reference: string; date: string; due: string; amount: number };
export const customerRows: InvoiceRow[] = [
  { id: 1, name: 'Basket Case', reference: 'INV-0026', date: '2026-11-28', due: '2026-12-08', amount: 914.550 },
  { id: 2, name: 'Bayside Club', reference: 'INV-0028', date: '2026-11-28', due: '2026-12-17', amount: 234 },
  ...[250,216.5,21.7,703.63].map((amount,i) => ({ id: i+3, name: 'City Limousines', reference: ['INV-0006','INV-0012','INV-0017','INV-0024'][i] ?? '', date: '2026-10-14', due: '2026-10-24', amount })),
  { id: 7, name: 'DIISR – Small Business Services', reference: 'INV-0016', date: '2026-10-19', due: '2026-10-29', amount: 270.63 },
  { id: 8, name: 'Marine Systems', reference: 'INV-0027', date: '2026-11-28', due: '2026-12-04', amount: 396 },
  { id: 9, name: 'Ridgeway University', reference: 'INV-0025', date: '2026-11-07', due: '2026-11-28', amount: 6187.5 },
];
export const supplierRows: InvoiceRow[] = [
  ['Bayside Club','',130],['Bayside Wholesale','GB1-White',840],['Capital Cab Co','CS815',242],['Central Copiers','945-OCon',163.56],['Net Connect','Rpt',54.13],['PC Complete','',2132.51],['PowerDirect','Rpt',108.6],['SMART Agency','SM0195',2000],['SMART Agency','SM0210',2500],['Swanston Security','AP',59.54],['Xero','AP',31.39],['Young Bros Transport','',125.03],
].map(([name,reference,amount],i) => ({id: i+1, name: String(name), reference: String(reference), amount: Number(amount), date: '2026-11-23', due: '2026-12-03'}));
export function invoiceTotal(rows: readonly InvoiceRow[]) { return rows.reduce((sum,row) => sum + Math.round(row.amount * 1000),0) / 1000; }
export function invoiceValid(row: InvoiceRow) { return row.name.trim().length > 0 && Number.isFinite(row.amount) && row.amount > 0 && Boolean(row.date) && Boolean(row.due); }
export function stockValue(quantity: number, cost: number) { return Math.round(quantity * cost * 1000) / 1000; }
