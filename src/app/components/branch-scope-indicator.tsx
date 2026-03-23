import { Building2, Globe } from 'lucide-react';
import { useBranch } from '../contexts/branch-context';

export function BranchScopeIndicator() {
  const { isAllBranches, currentBranch, branches } = useBranch();

  if (isAllBranches) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm">
        <Globe className="w-4 h-4 text-blue-600" />
        <span className="text-blue-900">
          Viewing data across <strong>{branches.length} branches</strong>
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg text-sm">
      <Building2 className="w-4 h-4 text-green-600" />
      <span className="text-green-900">
        Viewing data for <strong>{currentBranch?.name}</strong>
      </span>
    </div>
  );
}
