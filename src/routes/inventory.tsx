import { createFileRoute } from '@tanstack/react-router';
import { OnboardingPage } from '@/components/onboarding-page';
export const Route = createFileRoute('/inventory')({
  head: () => ({meta:[{title:'Opening stock · Haseeb'},{name:'description',content:'Add the inventory items behind your opening stock balance.'},{property:'og:title',content:'Opening stock · Haseeb'},{property:'og:description',content:'Review and match the items in your opening stock.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
  component: () => <OnboardingPage inventory />,
});
