import { CustomerShell } from './CustomerShell';
import { CustomerOverview } from './CustomerOverview';

export function CustomerDashboard() {
  return (
    <CustomerShell>
      <CustomerOverview />
    </CustomerShell>
  );
}
