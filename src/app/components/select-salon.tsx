import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from './auth-layout';
import { Building2, Plus } from 'lucide-react';

// Mock data for demonstration
const mockSalons = [
  { id: '1', name: 'Downtown Beauty Studio', location: 'New York, NY' },
  { id: '2', name: 'Elegance Salon & Spa', location: 'Los Angeles, CA' },
  { id: '3', name: 'The Hair Lounge', location: 'Chicago, IL' },
];

export function SelectSalon() {
  const navigate = useNavigate();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newSalonName, setNewSalonName] = useState('');
  const [newSalonLocation, setNewSalonLocation] = useState('');

  const handleSelectSalon = (salonId: string) => {
    // Mock salon selection - navigate to dashboard
    navigate('/dashboard');
  };

  const handleCreateSalon = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock salon creation - navigate to dashboard
    navigate('/dashboard');
  };

  if (showCreateForm) {
    return (
      <AuthLayout 
        title="Create new salon" 
        subtitle="Set up your salon workspace"
      >
        <form onSubmit={handleCreateSalon} className="space-y-5">
          <div>
            <label htmlFor="salonName" className="block text-sm font-medium text-gray-700 mb-1.5">
              Salon name
            </label>
            <input
              id="salonName"
              type="text"
              value={newSalonName}
              onChange={(e) => setNewSalonName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="My Salon"
              required
            />
          </div>

          <div>
            <label htmlFor="salonLocation" className="block text-sm font-medium text-gray-700 mb-1.5">
              Location
            </label>
            <input
              id="salonLocation"
              type="text"
              value={newSalonLocation}
              onChange={(e) => setNewSalonLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="City, State"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="flex-1 bg-white text-gray-700 py-2.5 px-4 rounded-md border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Create salon
            </button>
          </div>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout 
      title="Select a salon" 
      subtitle="Choose which salon to access"
    >
      <div className="space-y-3">
        {mockSalons.map((salon) => (
          <button
            key={salon.id}
            onClick={() => handleSelectSalon(salon.id)}
            className="w-full flex items-center gap-3 p-4 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-left"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
              <Building2 className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900">{salon.name}</p>
              <p className="text-sm text-gray-500">{salon.location}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <button
          onClick={() => setShowCreateForm(true)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create new salon
        </button>
      </div>

      <div className="mt-6 text-center">
        <a href="/" className="text-sm text-gray-600 hover:text-gray-900">
          Sign out
        </a>
      </div>
    </AuthLayout>
  );
}