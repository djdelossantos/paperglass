import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Search, Plus, Edit, Trash2, DollarSign, Clock } from 'lucide-react';

interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
  description: string;
  active: boolean;
}

const mockServices: Service[] = [
  {
    id: '1',
    name: 'Women\'s Haircut',
    category: 'Hair Styling',
    price: 75,
    duration: 45,
    description: 'Professional haircut and styling',
    active: true,
  },
  {
    id: '2',
    name: 'Men\'s Haircut',
    category: 'Hair Styling',
    price: 45,
    duration: 30,
    description: 'Classic men\'s cut and style',
    active: true,
  },
  {
    id: '3',
    name: 'Full Color',
    category: 'Hair Coloring',
    price: 135,
    duration: 120,
    description: 'Complete hair coloring service',
    active: true,
  },
  {
    id: '4',
    name: 'Highlights',
    category: 'Hair Coloring',
    price: 165,
    duration: 150,
    description: 'Partial or full highlights',
    active: true,
  },
  {
    id: '5',
    name: 'Balayage',
    category: 'Hair Coloring',
    price: 185,
    duration: 180,
    description: 'Hand-painted highlights',
    active: true,
  },
  {
    id: '6',
    name: 'Deep Conditioning Treatment',
    category: 'Hair Treatments',
    price: 45,
    duration: 30,
    description: 'Intensive conditioning treatment',
    active: true,
  },
  {
    id: '7',
    name: 'Keratin Treatment',
    category: 'Hair Treatments',
    price: 250,
    duration: 180,
    description: 'Smoothing keratin treatment',
    active: true,
  },
  {
    id: '8',
    name: 'Manicure',
    category: 'Nail Services',
    price: 35,
    duration: 45,
    description: 'Basic manicure service',
    active: true,
  },
  {
    id: '9',
    name: 'Pedicure',
    category: 'Nail Services',
    price: 55,
    duration: 60,
    description: 'Basic pedicure service',
    active: true,
  },
  {
    id: '10',
    name: 'Gel Manicure',
    category: 'Nail Services',
    price: 50,
    duration: 60,
    description: 'Gel polish manicure',
    active: true,
  },
  {
    id: '11',
    name: 'Facial Treatment',
    category: 'Spa Services',
    price: 95,
    duration: 60,
    description: 'Relaxing facial treatment',
    active: true,
  },
  {
    id: '12',
    name: 'Makeup Application',
    category: 'Makeup',
    price: 65,
    duration: 45,
    description: 'Professional makeup application',
    active: true,
  },
];

const categories = ['All', 'Hair Styling', 'Hair Coloring', 'Hair Treatments', 'Nail Services', 'Spa Services', 'Makeup'];

export function ServicesManagement() {
  const [services] = useState<Service[]>(mockServices);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddService, setShowAddService] = useState(false);

  const filteredServices = services.filter((service) => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryStats = (category: string) => {
    const categoryServices = category === 'All' 
      ? services 
      : services.filter(s => s.category === category);
    return {
      count: categoryServices.length,
      avgPrice: Math.round(categoryServices.reduce((sum, s) => sum + s.price, 0) / categoryServices.length),
    };
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Services Management</h1>
              <p className="text-sm text-gray-600 mt-1">{services.length} total services</p>
            </div>
            <button
              onClick={() => setShowAddService(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Add Service
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-4 sm:gap-6 overflow-x-auto pb-px">
            {categories.map((category) => {
              const stats = getCategoryStats(category);
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {category}
                  <span className="ml-1.5 text-xs text-gray-400">({stats.count})</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 hover:shadow-lg active:scale-[0.98] transition-all">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base truncate">{service.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500">{service.category}</p>
                </div>
                <div className="flex gap-1 sm:gap-2 flex-shrink-0 ml-2">
                  <button className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md active:scale-95 transition-all">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 sm:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md active:scale-95 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">{service.description}</p>
              
              <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200">
                <div className="flex items-center gap-1 text-gray-700">
                  <DollarSign className="w-4 h-4 text-gray-500 hidden sm:inline" />
                  <span className="font-semibold text-base sm:text-lg">₱{service.price}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs sm:text-sm">{service.duration} min</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm sm:text-base">No services found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Add Service Modal - INSIDE DashboardLayout but outside content div */}
      {showAddService && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4 z-[9999]"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={() => setShowAddService(false)}
        >
          <div 
            className="bg-white rounded-lg p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl relative z-[10000]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Add New Service</h2>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Women's Haircut"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Hair Styling</option>
                  <option>Hair Coloring</option>
                  <option>Hair Treatments</option>
                  <option>Nail Services</option>
                  <option>Spa Services</option>
                  <option>Makeup</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₱)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration (min)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Service description..."
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddService(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddService(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                Add Service
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}