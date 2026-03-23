import { useBranch } from '../contexts/branch-context';

/**
 * Hook to get branch-scoped data filtering message
 * Use this in pages that display data to show users what data they're viewing
 */
export function useBranchScope() {
  const { isAllBranches, currentBranch, branches } = useBranch();

  const getScopeMessage = () => {
    if (isAllBranches) {
      return `Viewing data across all ${branches.length} branches`;
    }
    return `Viewing data for ${currentBranch?.name}`;
  };

  const getScopeFilter = () => {
    if (isAllBranches) {
      return null; // No filter, show all
    }
    return currentBranch?.id || null;
  };

  const requiresBranchSelection = (featureName: string) => {
    if (isAllBranches) {
      return {
        required: true,
        message: `Please select a specific branch to access ${featureName}`,
      };
    }
    return { required: false, message: '' };
  };

  return {
    isAllBranches,
    currentBranch,
    branches,
    branchId: getScopeFilter(),
    scopeMessage: getScopeMessage(),
    requiresBranchSelection,
  };
}
