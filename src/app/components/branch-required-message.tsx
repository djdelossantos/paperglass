import { Building2, AlertCircle } from 'lucide-react';
import { useBranch } from '../contexts/branch-context';

interface BranchRequiredMessageProps {
  featureName: string;
  description?: string;
}

export function BranchRequiredMessage({ featureName, description }: BranchRequiredMessageProps) {
  const { branches, setSelectedBranch } = useBranch();

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white rounded-lg border-2 border-orange-200 p-8 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-orange-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Branch Selection Required</h3>
        <p className="text-gray-600 mb-6">
          {description || `Please select a specific branch to access ${featureName}.`}
        </p>
        
        <div className="space-y-2 mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Select a branch:</p>
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranch(branch.id)}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-colors text-left"
            >
              <Building2 className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{branch.name}</div>
                <div className="text-xs text-gray-500">{branch.address}</div>
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-500">
          Or use the branch selector at the top of the page
        </p>
      </div>
    </div>
  );
}
