import { useBranch } from '../contexts/branch-context';
import { Building2, Check, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function BranchSelector() {
  const { selectedBranch, setSelectedBranch, branches, isAllBranches, currentBranch } = useBranch();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Check if user is a manager (branch-locked)
  const userRole = localStorage.getItem('userRole');
  const isManager = userRole === 'manager';
  const assignedBranch = localStorage.getItem('assignedBranch');

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const displayText = isAllBranches ? 'All Branches' : currentBranch?.name || 'Select Branch';

  // If manager is locked to a branch, show locked view
  if (isManager && assignedBranch) {
    return (
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg min-w-0 max-w-[180px] sm:max-w-none sm:min-w-[240px]">
        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-medium text-gray-900 truncate">{currentBranch?.name}</span>
            <span className="text-xs bg-orange-100 text-orange-700 px-1.5 sm:px-2 py-0.5 rounded font-medium flex-shrink-0">🔒</span>
          </div>
          <div className="text-xs text-gray-500 hidden sm:block">Manager view only</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-w-0" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-auto min-w-0 max-w-[180px] sm:max-w-none sm:min-w-[240px]"
      >
        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 flex-shrink-0" />
        <span className="flex-1 text-left text-xs sm:text-sm font-medium text-gray-900 truncate">{displayText}</span>
        <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-600 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {/* All Branches Option */}
          <button
            onClick={() => {
              setSelectedBranch(null);
              setIsOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
              isAllBranches ? 'bg-blue-50' : ''
            }`}
          >
            <Building2 className={`w-5 h-5 ${isAllBranches ? 'text-blue-600' : 'text-gray-400'}`} />
            <span className={`flex-1 text-left ${isAllBranches ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
              All Branches
            </span>
            {isAllBranches && <Check className="w-5 h-5 text-blue-600" />}
          </button>

          <div className="border-t border-gray-200" />

          {/* Individual Branches */}
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => {
                setSelectedBranch(branch.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                selectedBranch === branch.id ? 'bg-blue-50' : ''
              }`}
            >
              <Building2 className={`w-5 h-5 ${selectedBranch === branch.id ? 'text-blue-600' : 'text-gray-400'}`} />
              <div className="flex-1 text-left">
                <div className={`text-sm ${selectedBranch === branch.id ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                  {branch.name}
                </div>
                <div className="text-xs text-gray-500">{branch.address}</div>
              </div>
              {selectedBranch === branch.id && <Check className="w-5 h-5 text-blue-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}