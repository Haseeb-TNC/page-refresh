import { createFileRoute } from '@tanstack/react-router';
import { OnboardingPage } from '@/components/onboarding-page';
export const Route = createFileRoute('/customers-suppliers')({
  validateSearch: (s: Record<string, unknown>): { tab?: string; q?: string } => ({ ...(typeof s['tab'] === 'string' ? {tab:s['tab']} : {}), ...(typeof s['q'] === 'string' ? {q:s['q']} : {}) }),
  head: () => ({meta:[{title:'Customers and suppliers · Haseeb'},{name:'description',content:'Review the unpaid invoices and bills behind your opening balances.'},{property:'og:title',content:'Customers and suppliers · Haseeb'},{property:'og:description',content:'Review your opening customer and supplier balances.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
  component: () => <OnboardingPage customersSuppliers />,
});
