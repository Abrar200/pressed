import React from 'react';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { useLocation as useLocationCtx } from '@/context/LocationContext';

const getTodayHours = (hours: { day: string; hours: string }[]) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = days[new Date().getDay()];
  return hours.find(h => h.day === today)?.hours || 'Closed';
};

const VenueBar: React.FC = () => {
  const { selectedLocationId, setSelectedLocationId, locations } = useLocationCtx();

  return (
    <div className="bg-[#2d3a1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-0 sm:gap-0">
          {locations.map((loc, idx) => {
            const isSelected = selectedLocationId === loc.id;
            const todayHours = getTodayHours(loc.hours);

            return (
              <React.Fragment key={loc.id}>
                {idx > 0 && (
                  <div className="hidden sm:block w-px bg-white/20 self-stretch my-1.5" />
                )}
                {idx > 0 && (
                  <div className="sm:hidden h-px bg-white/20 mx-4" />
                )}
                <button
                  onClick={() => !loc.comingSoon && setSelectedLocationId(loc.id)}
                  disabled={!!loc.comingSoon}
                  className={`flex-1 flex items-center gap-3 px-4 lg:px-6 py-2.5 sm:py-2 transition-all text-left group relative ${
                    loc.comingSoon
                      ? 'cursor-default opacity-70'
                      : isSelected
                      ? 'bg-[#6B7F3A]'
                      : 'hover:bg-white/10'
                  }`}
                >
                  {/* Selection indicator */}
                  {isSelected && !loc.comingSoon && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-white hidden sm:block" />
                  )}

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isSelected && !loc.comingSoon ? 'bg-white/20' : 'bg-white/10 group-hover:bg-white/15'
                  }`}>
                    <MapPin className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm truncate">{loc.shortName}</span>
                      {loc.comingSoon ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-400/30 text-amber-200 px-1.5 py-0.5 rounded-full leading-none">
                          Coming Soon
                        </span>
                      ) : isSelected && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded-full leading-none">
                          Selected
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/70 mt-0.5">
                      {loc.comingSoon ? (
                        <span className="text-white/60 italic">Opening soon in Modbury</span>
                      ) : (
                        <>
                          <span className="flex items-center gap-1 truncate">
                            <Clock className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">Today: {todayHours}</span>
                          </span>
                          <span className="hidden lg:flex items-center gap-1">
                            <Phone className="w-3 h-3 flex-shrink-0" />
                            {loc.phoneFormatted}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {!loc.comingSoon && (
                    <a
                      href={loc.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors flex-shrink-0 ${
                        isSelected
                          ? 'bg-white text-[#6B7F3A] hover:bg-white/90'
                          : 'bg-white/15 text-white hover:bg-white/25'
                      }`}
                    >
                      <ExternalLink className="w-3 h-3" />
                      Order
                    </a>
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VenueBar;