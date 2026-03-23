import { DashboardLayout } from './dashboard-layout';
import { useState } from 'react';
import { Plus, Edit, Trash2, Calendar, DollarSign, Tag, Gift, Copy, Eye, EyeOff, Percent } from 'lucide-react';

interface Promotion {
  id: string;
  name: string;
  description: string;
  type: 'package' | 'discount' | 'bundle';
  services: string[];
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  redemptions: number;
  maxRedemptions?: number;
  image?: string;
}

const mockPromotions: Promotion[] = [
  {
    id: '1',
    name: "Valentine's Day Romance Package",
    description: 'Couples package with haircut, styling, and champagne',
    type: 'package',
    services: ["Women's Haircut", "Men's Haircut", "Styling"],
    originalPrice: 180,
    discountedPrice: 135,
    discountPercent: 25,
    startDate: '2026-02-01',
    endDate: '2026-02-14',
    isActive: true,
    redemptions: 24,
    maxRedemptions: 50,
  },
  {
    id: '2',
    name: 'Spring Refresh Bundle',
    description: 'Full color + deep conditioning treatment',
    type: 'bundle',
    services: ['Full Color', 'Deep Conditioning Treatment'],
    originalPrice: 180,
    discountedPrice: 150,
    discountPercent: 17,
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    isActive: true,
    redemptions: 12,
  },
  {
    id: '3',
    name: 'New Client Special',
    description: '20% off first visit',
    type: 'discount',
    services: ['All Services'],
    originalPrice: 0,
    discountedPrice: 0,
    discountPercent: 20,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    redemptions: 89,
  },
  {
    id: '4',
    name: 'Holiday Glam Package',
    description: 'Haircut, color, and makeup',
    type: 'package',
    services: ["Women's Haircut", 'Highlights', 'Makeup Application'],
    originalPrice: 305,
    discountedPrice: 245,
    discountPercent: 20,
    startDate: '2025-12-15',
    endDate: '2025-12-31',
    isActive: false,
    redemptions: 42,
    maxRedemptions: 50,
  },
];

export function PromotionsManagement() {
  const [promotions] = useState<Promotion[]>(mockPromotions);
  const [showAddPromotion, setShowAddPromotion] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'all' | 'active' | 'scheduled' | 'expired'>('all');

  const getFilteredPromotions = () => {
    const today = new Date().toISOString().split('T')[0];
    
    switch (selectedTab) {
      case 'active':
        return promotions.filter(p => p.isActive && p.startDate <= today && p.endDate >= today);
      case 'scheduled':
        return promotions.filter(p => p.startDate > today);
      case 'expired':
        return promotions.filter(p => p.endDate < today);
      default:
        return promotions;
    }
  };

  const filteredPromotions = getFilteredPromotions();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'package':
        return Gift;
      case 'bundle':
        return Tag;
      case 'discount':
        return Percent;
      default:
        return Tag;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'package':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'bundle':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'discount':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const isExpired = (endDate: string) => {
    return endDate < new Date().toISOString().split('T')[0];
  };

  const isScheduled = (startDate: string) => {
    return startDate > new Date().toISOString().split('T')[0];
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 w-full">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Promotions & Packages</h1>
              <p className="text-sm text-gray-600 mt-1">Create special offers and service bundles</p>
            </div>
            <button
              onClick={() => setShowAddPromotion(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Create Promotion
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3 mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Gift className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
              </div>
              <div className="min-w-0">
                <div className="text-2xl sm:text-2xl font-semibold text-gray-900">
                  {promotions.filter(p => p.isActive).length}
                </div>
                <div className="text-xs text-gray-600">Active Promos</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3 mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <div className="text-2xl sm:text-2xl font-semibold text-gray-900">
                  {promotions.filter(p => isScheduled(p.startDate)).length}
                </div>
                <div className="text-xs text-gray-600">Scheduled</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3 mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
              </div>
              <div className="min-w-0">
                <div className="text-2xl sm:text-2xl font-semibold text-gray-900">
                  {promotions.reduce((sum, p) => sum + p.redemptions, 0)}
                </div>
                <div className="text-xs text-gray-600">Total Redeemed</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3 mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
              </div>
              <div className="min-w-0">
                <div className="text-2xl sm:text-2xl font-semibold text-gray-900 truncate">
                  {promotions.reduce((sum, p) => sum + (p.originalPrice - p.discountedPrice) * p.redemptions, 0).toLocaleString()}
                </div>
                <div className="text-xs text-gray-600">Discount Given</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-4 sm:gap-6 overflow-x-auto pb-px">
            {[
              { id: 'all', label: 'All Promotions' },
              { id: 'active', label: 'Active' },
              { id: 'scheduled', label: 'Scheduled' },
              { id: 'expired', label: 'Expired' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`pb-3 sm:pb-4 px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  selectedTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Promotions List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredPromotions.map((promo) => {
            const TypeIcon = getTypeIcon(promo.type);
            const expired = isExpired(promo.endDate);
            const scheduled = isScheduled(promo.startDate);

            return (
              <div
                key={promo.id}
                className={`bg-white rounded-lg border ${
                  expired ? 'border-gray-200 opacity-60' : 'border-gray-200'
                } p-4 sm:p-6 hover:shadow-md active:scale-[0.99] transition-all`}
              >
                {/* Mobile Layout */}
                <div className="md:hidden space-y-3">
                  {/* Header Row */}
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      promo.type === 'package' ? 'bg-purple-100' :
                      promo.type === 'bundle' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      <TypeIcon className={`w-5 h-5 ${
                        promo.type === 'package' ? 'text-purple-600' :
                        promo.type === 'bundle' ? 'text-blue-600' : 'text-green-600'
                      }`} />
                    </div>

                    {/* Title & Badges */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm truncate">{promo.name}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getTypeColor(promo.type)}`}>
                          {promo.type.charAt(0).toUpperCase() + promo.type.slice(1)}
                        </span>
                        {expired && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                            Expired
                          </span>
                        )}
                        {scheduled && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-600 border border-blue-200">
                            Scheduled
                          </span>
                        )}
                        {promo.isActive && !expired && !scheduled && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-600 border border-green-200">
                            Active
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pricing (Mobile) */}
                    <div className="text-right flex-shrink-0">
                      {promo.type !== 'discount' ? (
                        <>
                          <div className="text-xs text-gray-500 line-through">₱{promo.originalPrice}</div>
                          <div className="text-lg font-bold text-green-600">₱{promo.discountedPrice}</div>
                          <div className="text-xs text-green-600">{promo.discountPercent}% off</div>
                        </>
                      ) : (
                        <>
                          <div className="text-xl font-bold text-green-600">{promo.discountPercent}%</div>
                          <div className="text-xs text-gray-600">OFF</div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-600">{promo.description}</p>

                  {/* Services */}
                  <div className="flex flex-wrap gap-1.5">
                    {promo.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  {/* Date & Redemptions */}
                  <div className="flex flex-col gap-2 text-xs text-gray-600 pt-2 border-t border-gray-200">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{new Date(promo.startDate).toLocaleDateString()} - {new Date(promo.endDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>
                        {promo.redemptions} redeemed
                        {promo.maxRedemptions && ` / ${promo.maxRedemptions} max`}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button
                      className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-md active:scale-95 transition-all"
                      title="Edit"
                    >
                      <Edit className="w-3.5 h-3.5 inline mr-1" />
                      Edit
                    </button>
                    <button
                      className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-md active:scale-95 transition-all"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5 inline mr-1" />
                      Copy
                    </button>
                    <button
                      className="px-3 py-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md active:scale-95 transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex items-start justify-between gap-4">
                  {/* Left Section */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      promo.type === 'package' ? 'bg-purple-100' :
                      promo.type === 'bundle' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      <TypeIcon className={`w-6 h-6 ${
                        promo.type === 'package' ? 'text-purple-600' :
                        promo.type === 'bundle' ? 'text-blue-600' : 'text-green-600'
                      }`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{promo.name}</h3>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getTypeColor(promo.type)}`}>
                          {promo.type.charAt(0).toUpperCase() + promo.type.slice(1)}
                        </span>
                        {expired && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                            Expired
                          </span>
                        )}
                        {scheduled && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-600 border border-blue-200">
                            Scheduled
                          </span>
                        )}
                        {promo.isActive && !expired && !scheduled && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-600 border border-green-200">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{promo.description}</p>

                      {/* Services */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {promo.services.map((service, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      {/* Date Range & Redemptions */}
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(promo.startDate).toLocaleDateString()} - {new Date(promo.endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-4 h-4" />
                          <span>
                            {promo.redemptions} redeemed
                            {promo.maxRedemptions && ` / ${promo.maxRedemptions} max`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Pricing & Actions */}
                  <div className="flex flex-col items-end gap-3">
                    {/* Pricing */}
                    <div className="text-right">
                      {promo.type !== 'discount' ? (
                        <>
                          <div className="text-sm text-gray-500 line-through">₱{promo.originalPrice}</div>
                          <div className="text-2xl font-bold text-green-600">₱{promo.discountedPrice}</div>
                          <div className="text-xs text-green-600">Save {promo.discountPercent}%</div>
                        </>
                      ) : (
                        <>
                          <div className="text-2xl font-bold text-green-600">{promo.discountPercent}%</div>
                          <div className="text-xs text-gray-600">OFF</div>
                        </>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                        title="Duplicate"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"
                        title={promo.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {promo.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredPromotions.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4 text-sm sm:text-base">No promotions found in this category</p>
            <button
              onClick={() => setShowAddPromotion(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
            >
              Create Your First Promotion
            </button>
          </div>
        )}
      </div>

      {/* Create Promotion Modal */}
      {showAddPromotion && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4 z-[9999]"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={() => setShowAddPromotion(false)}
        >
          <div 
            className="bg-white rounded-lg p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Create New Promotion</h2>
            
            <div className="space-y-3 sm:space-y-4">
              {/* Promotion Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Promotion Type</label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { id: 'package', label: 'Package', icon: Gift, desc: 'Bundle multiple services' },
                    { id: 'bundle', label: 'Bundle', icon: Tag, desc: 'Combine services at discount' },
                    { id: 'discount', label: 'Discount', icon: Percent, desc: 'Percentage off services' },
                  ].map((type) => {
                    const TypeIcon = type.icon;
                    return (
                      <button
                        key={type.id}
                        className="p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 active:scale-95 transition-all text-left"
                      >
                        <TypeIcon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 mb-1 sm:mb-2" />
                        <div className="font-medium text-gray-900 text-xs sm:text-sm">{type.label}</div>
                        <div className="text-xs text-gray-500 hidden sm:block">{type.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Promotion Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Promotion Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Valentine's Day Romance Package"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                  placeholder="Describe what's included in this promotion..."
                />
              </div>

              {/* Services Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Services</label>
                <div className="border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                  {['Women\'s Haircut', 'Men\'s Haircut', 'Full Color', 'Highlights', 'Manicure', 'Pedicure'].map((service) => (
                    <label key={service} className="flex items-center gap-2 py-2 hover:bg-gray-50 px-2 rounded cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Original (₱)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Promo (₱)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Discount (%)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                    disabled
                  />
                </div>
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Max Redemptions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Redemptions (Optional)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Leave empty for unlimited"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900 text-sm">Activate Immediately</div>
                  <div className="text-xs text-gray-600">Make this promotion available right away</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddPromotion(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddPromotion(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                Create Promotion
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}