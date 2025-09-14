import { Dashboard } from '../Dashboard';

export default function DashboardExample() {
  return (
    <Dashboard
      onNavigate={(section) => console.log('Navigate to:', section)}
    />
  );
}