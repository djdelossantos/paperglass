import { useBranch } from '../contexts/branch-context';
import { ExecutiveDashboard } from './executive-dashboard';
import { OperationalDashboard } from './operational-dashboard';

export function Dashboard() {
  const { isAllBranches } = useBranch();
  const userRole = localStorage.getItem('userRole');

  // Managers should NEVER see Executive Dashboard, even if somehow in "All Branches" mode
  const shouldShowExecutive = isAllBranches && userRole === 'owner';

  // Show Executive Dashboard only for Owners when "All Branches" is selected
  // Show Operational Dashboard for Managers (always) or when specific branch is selected
  return shouldShowExecutive ? <ExecutiveDashboard /> : <OperationalDashboard />;
}