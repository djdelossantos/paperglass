import { DashboardLayout } from './dashboard-layout';
import { Upload, Palette, Type, Eye, Sparkles, Building2, Check } from 'lucide-react';
import { useState } from 'react';
import paperGlassMark from '../../assets/paper-glass-mark.svg';

const presetThemes = [
  {
    id: 'default',
    name: 'Paper/Glass Default',
    primary: '#2563eb',
    secondary: '#7c3aed',
    accent: '#0891b2',
    preview: 'from-blue-600 to-blue-700',
  },
  {
    id: 'elegance',
    name: 'Elegant Black',
    primary: '#1f2937',
    secondary: '#d4af37',
    accent: '#9333ea',
    preview: 'from-gray-800 to-gray-900',
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    primary: '#be185d',
    secondary: '#b45309',
    accent: '#ec4899',
    preview: 'from-pink-700 to-rose-600',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    primary: '#0369a1',
    secondary: '#0891b2',
    accent: '#06b6d4',
    preview: 'from-sky-700 to-cyan-600',
  },
  {
    id: 'forest',
    name: 'Forest Green',
    primary: '#065f46',
    secondary: '#059669',
    accent: '#10b981',
    preview: 'from-emerald-700 to-green-600',
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    primary: '#c2410c',
    secondary: '#ea580c',
    accent: '#f97316',
    preview: 'from-orange-700 to-orange-500',
  },
];

const fontOptions = [
  { id: 'inter', name: 'Inter (Default)', style: 'font-sans' },
  { id: 'serif', name: 'Serif Classic', style: 'font-serif' },
  { id: 'poppins', name: 'Poppins', style: 'font-sans' },
  { id: 'playfair', name: 'Playfair Display', style: 'font-serif' },
];

export function AppearanceSettings() {
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [selectedFont, setSelectedFont] = useState('inter');
  const [customColors, setCustomColors] = useState({
    primary: '#2563eb',
    secondary: '#7c3aed',
    accent: '#0891b2',
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [salonName, setSalonName] = useState('Downtown Beauty');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const logoUrl = reader.result as string;
        setLogoPreview(logoUrl);
        // Save to localStorage
        localStorage.setItem('salonLogo', logoUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = () => {
    localStorage.setItem('salonName', salonName);
  };

  const handleSaveColors = () => {
    localStorage.setItem('salonPrimaryColor', customColors.primary);
    localStorage.setItem('salonSecondaryColor', customColors.secondary);
    localStorage.setItem('salonAccentColor', customColors.accent);
  };

  const handleSaveAll = () => {
    handleSaveName();
    handleSaveColors();
    // Show success message or refresh
    alert('Settings saved! Your branding will appear throughout the platform.');
    window.location.reload();
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">Appearance Settings</h1>
          <p className="text-gray-600 text-sm">
            Customize your salon's branding and theme
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Settings Panel */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Logo Upload */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Upload className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Salon Logo</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Upload your salon's logo. This will appear in the header and login page.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-28 h-28 sm:w-32 sm:h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 flex-shrink-0">
                  {logoPreview ? (
                    <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="text-center">
                      <Building2 className="w-10 sm:w-12 h-10 sm:h-12 text-gray-400 mx-auto mb-2" />
                      <span className="text-xs text-gray-500">No logo</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 w-full">
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-blue-700 transition-colors">
                      Upload Logo
                    </span>
                  </label>
                  <p className="text-xs text-gray-500 mt-2">
                    Recommended: PNG or SVG, max 500KB, square format (e.g., 200×200px)
                  </p>
                  {logoPreview && (
                    <button
                      onClick={() => {
                        setLogoPreview(null);
                        localStorage.removeItem('salonLogo');
                      }}
                      className="text-xs sm:text-sm text-red-600 hover:text-red-700 mt-2"
                    >
                      Remove logo
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Salon Name */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Type className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Salon Name</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                This name will appear throughout the platform when your logo isn't visible.
              </p>
              <input
                type="text"
                value={salonName}
                onChange={(e) => setSalonName(e.target.value)}
                className="w-full px-3 sm:px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your salon name"
              />
            </div>

            {/* Preset Themes */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Palette className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Theme Presets</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Choose a preset theme to match your salon's aesthetic.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {presetThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setSelectedTheme(theme.id);
                      setCustomColors({
                        primary: theme.primary,
                        secondary: theme.secondary,
                        accent: theme.accent,
                      });
                    }}
                    className={`relative rounded-lg border-2 transition-all ${
                      selectedTheme === theme.id
                        ? 'border-blue-600 shadow-md'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`h-20 sm:h-24 rounded-t-md bg-gradient-to-br ${theme.preview}`}></div>
                    <div className="p-2 sm:p-3 text-left">
                      <div className="text-xs sm:text-sm font-medium text-gray-900">{theme.name}</div>
                    </div>
                    {selectedTheme === theme.id && (
                      <div className="absolute top-2 right-2 w-5 sm:w-6 h-5 sm:h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Custom Colors</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Fine-tune your brand colors or create a completely custom theme.
              </p>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={customColors.primary}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, primary: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer flex-shrink-0"
                    />
                    <input
                      type="text"
                      value={customColors.primary}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, primary: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                      placeholder="#2563eb"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Used for buttons, links, highlights</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secondary Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={customColors.secondary}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, secondary: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer flex-shrink-0"
                    />
                    <input
                      type="text"
                      value={customColors.secondary}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, secondary: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                      placeholder="#7c3aed"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Used for gradients, accents</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={customColors.accent}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, accent: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer flex-shrink-0"
                    />
                    <input
                      type="text"
                      value={customColors.accent}
                      onChange={(e) => {
                        setCustomColors({ ...customColors, accent: e.target.value });
                        setSelectedTheme('custom');
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                      placeholder="#0891b2"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Used for highlights, badges</p>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Type className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">Typography</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Choose a font family that matches your salon's personality.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {fontOptions.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setSelectedFont(font.id)}
                    className={`p-3 sm:p-4 rounded-lg border-2 text-left transition-all ${
                      selectedFont === font.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`text-base sm:text-lg font-semibold text-gray-900 mb-1 ${font.style}`}>
                      {font.name}
                    </div>
                    <div className={`text-xs sm:text-sm text-gray-600 ${font.style}`}>
                      The quick brown fox jumps
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-between gap-3">
              <button className="order-2 sm:order-1 px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Reset to Default
              </button>
              <button
                onClick={handleSaveAll}
                className="order-1 sm:order-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Live Preview Panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <Eye className="w-4 sm:w-5 h-4 sm:h-5 text-gray-600" />
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900">Live Preview</h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
                  See how your branding looks in real-time.
                </p>

                {/* Preview Header */}
                <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
                  <div className="bg-white border-b border-gray-200 p-3 sm:p-4">
                    <div className="flex items-center gap-2">
                      {logoPreview ? (
                        <img src={logoPreview} alt="Logo" className="w-8 h-8 object-contain" />
                      ) : (
                        <img src={paperGlassMark} alt="Paper/Glass logo" className="w-8 h-8 rounded-xl object-contain" />
                      )}
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Paper/Glass</div>
                        <div className="text-xs text-gray-500">{salonName}</div>
                      </div>
                    </div>
                  </div>

                  {/* Preview Content */}
                  <div className="p-3 sm:p-4 bg-gray-50">
                    <div className="space-y-2 sm:space-y-3">
                      <button
                        className="w-full px-4 py-2 rounded-lg text-sm font-medium text-white"
                        style={{ backgroundColor: customColors.primary }}
                      >
                        Primary Button
                      </button>
                      <button
                        className="w-full px-4 py-2 rounded-lg text-sm font-medium text-white"
                        style={{ backgroundColor: customColors.secondary }}
                      >
                        Secondary Button
                      </button>
                      <div
                        className="px-3 py-1.5 rounded-full text-xs font-medium text-white inline-block"
                        style={{ backgroundColor: customColors.accent }}
                      >
                        Accent Badge
                      </div>
                    </div>
                  </div>
                </div>

                {/* Paper/Glass Branding Badge */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 border border-blue-100 rounded-lg p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium text-gray-900">Powered by Paper/Glass</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Your custom branding + Paper/Glass platform power. The best of both worlds.
                  </p>
                </div>
              </div>

              {/* Branding Strategy Info */}
              <div className="mt-4 sm:mt-6 bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                <h3 className="text-sm font-semibold text-blue-900 mb-2">White-Label Strategy</h3>
                <ul className="space-y-2 text-xs text-blue-800">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span>Your logo appears in the header and login page</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span>Your colors style all buttons, badges, and highlights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span>"Powered by Paper/Glass" badge appears in footer (subtle)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span>Staff and clients see your brand, not Paper/Glass</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
