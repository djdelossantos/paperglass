import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Branch {
  id: string;
  name: string;
  address: string;
  manager: string;
  status: 'active' | 'inactive';
}

interface BranchContextType {
  selectedBranch: string | null; // null = "All Branches"
  setSelectedBranch: (branchId: string | null) => void;
  branches: Branch[];
  isAllBranches: boolean;
  currentBranch: Branch | null;
}

const BranchContext = createContext<BranchContextType | undefined>(undefined);

// Mock branches data - replace with API call later
const mockBranches: Branch[] = [
  {
    id: 'branch-1',
    name: 'Main Branch - Makati',
    address: 'Ayala Avenue, Makati City',
    manager: 'Maria Santos',
    status: 'active',
  },
  {
    id: 'branch-2',
    name: 'BGC Branch',
    address: 'Bonifacio Global City, Taguig',
    manager: 'John Reyes',
    status: 'active',
  },
  {
    id: 'branch-3',
    name: 'Quezon City Branch',
    address: 'Timog Avenue, Quezon City',
    manager: 'Sarah Gonzales',
    status: 'active',
  },
];

export function BranchProvider({ children }: { children: ReactNode }) {
  const [selectedBranch, setSelectedBranchState] = useState<string | null>(null);
  const [branches] = useState<Branch[]>(mockBranches);

  // Load from localStorage on mount
  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    const assignedBranch = localStorage.getItem('assignedBranch');
    
    // If user is a manager OR staff with assigned branch, auto-set their branch
    if ((userRole === 'manager' || userRole === 'staff') && assignedBranch) {
      setSelectedBranchState(assignedBranch);
      return; // Don't check saved branch preference
    }
    
    // For owners, load their last selected branch
    const saved = localStorage.getItem('selectedBranch');
    if (saved) {
      setSelectedBranchState(saved === 'all' ? null : saved);
    }
  }, []);

  // Save to localStorage when changed
  const setSelectedBranch = (branchId: string | null) => {
    setSelectedBranchState(branchId);
    localStorage.setItem('selectedBranch', branchId === null ? 'all' : branchId);
  };

  const isAllBranches = selectedBranch === null;
  const currentBranch = selectedBranch 
    ? branches.find(b => b.id === selectedBranch) || null
    : null;

  return (
    <BranchContext.Provider
      value={{
        selectedBranch,
        setSelectedBranch,
        branches,
        isAllBranches,
        currentBranch,
      }}
    >
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch() {
  const context = useContext(BranchContext);
  if (context === undefined) {
    // Return safe defaults instead of throwing error
    // This allows components to work even without the provider
    return {
      selectedBranch: null,
      setSelectedBranch: () => {},
      branches: [],
      isAllBranches: true,
      currentBranch: null,
    };
  }
  return context;
}