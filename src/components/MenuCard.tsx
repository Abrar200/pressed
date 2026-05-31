import React from 'react';
import { Link } from 'react-router-dom';
import { MenuItem, isAvailableAt } from '@/data/menuData';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import { MapPin, ExternalLink } from 'lucide-react';

interface MenuCardProps {
  item: MenuItem;
  compact?: boolean;
  showAvailability?: boolean;
}

const tagColors: Record<string, string> = {
  V: 'bg-green-100 text-green-700',
  VG: 'bg-emerald-100 text-emerald-700',
  GF: 'bg-amber-100 text-amber-700',
  'GF Option': 'bg-amber-50 text-amber-600',
  Halal: 'bg-blue-100 text-blue-700',
};

const MenuCard: React.FC<MenuCardProps> = ({ item, compact = false, showAvailability = false }) => {
  const { selectedLocationId, selectedLocation, locations } = useLocationCtx();

  const available = isAvailableAt(item, selectedLocationId);

  // Get the Square order URL for the selected (or first) location
  const orderUrl = selectedLocation?.orderUrl || locations[0]?.orderUrl || '/order';

  // Determine which locations this item is at
  const availableLocations = item.availableAt && item.availableAt.length > 0
    ? locations.filter(l => item.availableAt!.includes(l.id))
    : locations;

  if (compact) {
    return (
      <div className={`flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all group ${!available ? 'opacity-50' : ''}`}>
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-gray-900 text-sm">{item.name}</h3>
            <span className="text-[#6B7F3A] font-bold text-sm whitespace-nowrap">${item.price.toFixed(2)}</span>
          </div>
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">{item.description}</p>
          <div className="flex items-center gap-2 mt-2">
            {item.tags.map(tag => (
              <span key={tag} className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}>
                {tag}
              </span>
            ))}
            {available ? (
              <Link
                to="/order"
                className="ml-auto text-[10px] font-semibold text-[#6B7F3A] hover:underline"
              >
                Order
              </Link>
            ) : (
              <span className="ml-auto text-[10px] text-red-400 font-medium">Not available here</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group ${!available ? 'opacity-60' : ''}`}>
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.popular && (
          <span className="absolute top-3 left-3 bg-[#6B7F3A] text-white text-xs font-bold px-3 py-1 rounded-full">
            Popular
          </span>
        )}
        {!available && selectedLocationId && (
          <div className="absolute inset-0 bg-white/40 flex items-center justify-center">
            <span className="bg-white/90 text-gray-600 text-sm font-semibold px-4 py-2 rounded-full shadow">
              Not available at this location
            </span>
          </div>
        )}
        {/* Hover overlay - Order on Square */}
        {available && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Link
              to="/order"
              className="px-5 py-2.5 bg-white text-[#6B7F3A] font-bold rounded-full shadow-lg hover:bg-[#6B7F3A] hover:text-white transition-all transform scale-90 group-hover:scale-100 flex items-center gap-2"
            >
              Order on Square
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900">{item.name}</h3>
          <span className="text-[#6B7F3A] font-bold whitespace-nowrap">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{item.description}</p>
        <div className="flex items-center gap-2 flex-wrap">
          {item.tags.map(tag => (
            <span key={tag} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}>
              {tag}
            </span>
          ))}
        </div>
        {/* Location availability badges */}
        {showAvailability && item.availableAt && item.availableAt.length > 0 && item.availableAt.length < locations.length && (
          <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-gray-50">
            <MapPin className="w-3 h-3 text-gray-400" />
            <span className="text-[10px] text-gray-400">
              Available at: {availableLocations.map(l => l.shortName).join(', ')}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuCard;
