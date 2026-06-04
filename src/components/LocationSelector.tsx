import React, { useRef, useEffect, useState } from 'react';
import { MapPin, ChevronDown, X } from 'lucide-react';
import { useLocation as useLocationCtx } from '@/context/LocationContext';

interface LocationSelectorProps {
  variant?: 'header' | 'inline' | 'full';
  onSelect?: (locationId: string) => void;
  className?: string;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ variant = 'header', onSelect, className = '' }) => {
  const { selectedLocationId, selectedLocation, setSelectedLocationId, locations } = useLocationCtx();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (id: string) => {
    // Don't allow selecting a coming-soon location
    const loc = locations.find(l => l.id === id);
    if (loc?.comingSoon) return;
    setSelectedLocationId(id);
    setOpen(false);
    onSelect?.(id);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedLocationId(null);
    setOpen(false);
  };

  if (variant === 'full') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${className}`}>
        {locations.map(loc => (
          <button
            key={loc.id}
            onClick={() => !loc.comingSoon && handleSelect(loc.id)}
            disabled={!!loc.comingSoon}
            className={`p-5 rounded-2xl border-2 text-left transition-all ${
              loc.comingSoon
                ? 'border-gray-200 bg-gray-50 opacity-70 cursor-not-allowed'
                : selectedLocationId === loc.id
                ? 'border-[#6B7F3A] bg-[#6B7F3A]/5 shadow-md'
                : 'border-gray-200 hover:border-[#6B7F3A]/40 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                loc.comingSoon
                  ? 'bg-gray-200 text-gray-400'
                  : selectedLocationId === loc.id
                  ? 'bg-[#6B7F3A] text-white'
                  : 'bg-[#6B7F3A]/10 text-[#6B7F3A]'
              }`}>
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className={`font-bold ${
                    loc.comingSoon ? 'text-gray-400' : selectedLocationId === loc.id ? 'text-[#6B7F3A]' : 'text-gray-900'
                  }`}>
                    {loc.name}
                  </h3>
                  {loc.comingSoon && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-sm mt-0.5">{loc.address}</p>
                <p className="text-gray-400 text-sm">{loc.addressLine2}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div ref={ref} className={`relative ${className}`}>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-[#6B7F3A] focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors text-left"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#6B7F3A]" />
            <span className={selectedLocation ? 'text-gray-900 font-medium' : 'text-gray-400'}>
              {selectedLocation ? selectedLocation.name : 'Select a location'}
            </span>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
            {locations.map(loc => (
              <button
                key={loc.id}
                onClick={() => !loc.comingSoon && handleSelect(loc.id)}
                disabled={!!loc.comingSoon}
                className={`w-full text-left px-4 py-3 transition-colors flex items-center gap-3 ${
                  loc.comingSoon
                    ? 'opacity-50 cursor-not-allowed text-gray-400'
                    : selectedLocationId === loc.id
                    ? 'bg-[#6B7F3A]/10 text-[#6B7F3A] hover:bg-[#6B7F3A]/10'
                    : 'text-gray-700 hover:bg-[#6B7F3A]/5'
                }`}
              >
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{loc.name}</span>
                    {loc.comingSoon && (
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-400">{loc.address}, {loc.addressLine2}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Header variant
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors hover:bg-[#6B7F3A]/10 border border-transparent hover:border-[#6B7F3A]/20"
      >
        <MapPin className="w-3.5 h-3.5 text-[#6B7F3A]" />
        <span className={`font-medium ${selectedLocation ? 'text-[#6B7F3A]' : 'text-gray-500'}`}>
          {selectedLocation ? selectedLocation.shortName : 'All locations'}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Choose Location</p>
          </div>
          {locations.map(loc => (
            <button
              key={loc.id}
              onClick={() => !loc.comingSoon && handleSelect(loc.id)}
              disabled={!!loc.comingSoon}
              className={`w-full text-left px-4 py-3 transition-colors flex items-center gap-3 ${
                loc.comingSoon
                  ? 'opacity-50 cursor-not-allowed'
                  : selectedLocationId === loc.id
                  ? 'bg-[#6B7F3A]/10 hover:bg-[#6B7F3A]/10'
                  : 'hover:bg-[#6B7F3A]/5'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                loc.comingSoon
                  ? 'bg-gray-100 text-gray-400'
                  : selectedLocationId === loc.id
                  ? 'bg-[#6B7F3A] text-white'
                  : 'bg-gray-100 text-gray-500'
              }`}>
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-medium text-sm ${
                    loc.comingSoon ? 'text-gray-400' : selectedLocationId === loc.id ? 'text-[#6B7F3A]' : 'text-gray-900'
                  }`}>
                    {loc.name}
                  </span>
                  {loc.comingSoon && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-400">{loc.address}, {loc.addressLine2}</div>
              </div>
              {selectedLocationId === loc.id && !loc.comingSoon && (
                <div className="w-2 h-2 rounded-full bg-[#6B7F3A]" />
              )}
            </button>
          ))}
          {selectedLocationId && (
            <button
              onClick={handleClear}
              className="w-full text-left px-4 py-3 border-t border-gray-100 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50/50 transition-colors flex items-center gap-2"
            >
              <X className="w-3.5 h-3.5" />
              Show all locations
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSelector;