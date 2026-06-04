import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { locations, combinedMapUrl } from '@/data/locationData';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import { MapPin, Phone, Clock, Navigation, ShoppingBag, ChevronDown, Mail, ExternalLink } from 'lucide-react';

type MapView = 'both' | string;

const Locations: React.FC = () => {
  const { setSelectedLocationId } = useLocationCtx();
  const [mapView, setMapView] = useState<MapView>('both');

  const handleOrderFromLocation = (locationId: string) => {
    setSelectedLocationId(locationId);
  };

  // Determine which map URL to show
  const getMapUrl = () => {
    if (mapView === 'both') return combinedMapUrl;
    const loc = locations.find(l => l.id === mapView);
    return loc ? loc.mapEmbedUrl : combinedMapUrl;
  };

  const getTodayIndex = () => {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1;
  };

  const todayIndex = getTodayIndex();

  return (
    <div>

      {/* Hero */}
      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Find Us</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">Our Locations</h1>
          <p className="text-gray-500 text-lg mt-3 max-w-xl">
            Open now at Myer Centre in the city. Tea Tree Plaza in Modbury — coming soon.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Map Section */}
        <div className="mb-14">
          {/* Map toggle tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setMapView('both')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                mapView === 'both'
                  ? 'bg-[#6B7F3A] text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Both Locations
            </button>
            {locations.map(loc => (
              <button
                key={loc.id}
                onClick={() => setMapView(loc.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  mapView === loc.id
                    ? 'bg-[#6B7F3A] text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <MapPin className="w-4 h-4" />
                {loc.shortName}
                {loc.comingSoon && (
                  <span className="text-[10px] font-bold bg-amber-400/30 text-amber-700 px-1.5 py-0.5 rounded-full">
                    Soon
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-[21/9] sm:aspect-[3/1]">
            <iframe
              key={mapView}
              src={getMapUrl()}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pressed. locations map"
            />
          </div>
        </div>

        {/* Both Location Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {locations.map(loc => {
            const isFocused = mapView === loc.id;
            return (
              <div
                key={loc.id}
                className={`rounded-2xl border-2 overflow-hidden transition-all ${
                  loc.comingSoon
                    ? 'border-gray-200 opacity-85'
                    : isFocused
                    ? 'border-[#6B7F3A] shadow-lg ring-2 ring-[#6B7F3A]/20'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                {/* Location Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden cursor-pointer" onClick={() => setMapView(loc.id)}>
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold text-white">{loc.name}</h2>
                      {loc.comingSoon && (
                        <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-white/80 text-sm mt-1">{loc.address}, {loc.addressLine2}</p>
                  </div>
                  {isFocused && !loc.comingSoon && (
                    <div className="absolute top-4 right-4 bg-[#6B7F3A] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Viewing on map
                    </div>
                  )}
                </div>

                <div className="p-6">
                  {loc.comingSoon ? (
                    /* Coming Soon content */
                    <div className="space-y-4 mb-6">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Address</p>
                          <p className="text-sm text-gray-500">{loc.address}</p>
                          <p className="text-sm text-gray-500">{loc.addressLine2}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-4 h-4 text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">Hours</p>
                          <p className="text-sm text-gray-400 italic">To be announced — opening soon!</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-2 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 font-semibold text-sm">
                        🚀 We're coming to Modbury soon — watch this space!
                      </div>
                    </div>
                  ) : (
                    /* Open location content */
                    <>
                      {/* Contact Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#6B7F3A]/10 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-4 h-4 text-[#6B7F3A]" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">Address</p>
                            <p className="text-sm text-gray-500">{loc.address}</p>
                            <p className="text-sm text-gray-500">{loc.addressLine2}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#6B7F3A]/10 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-4 h-4 text-[#6B7F3A]" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">Phone</p>
                            <a href={`tel:${loc.phone}`} className="text-sm text-[#6B7F3A] font-medium hover:underline">
                              {loc.phoneFormatted}
                            </a>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#6B7F3A]/10 flex items-center justify-center flex-shrink-0">
                            <Mail className="w-4 h-4 text-[#6B7F3A]" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">Email</p>
                            <a href={`mailto:${loc.email}`} className="text-sm text-[#6B7F3A] font-medium hover:underline">
                              {loc.email}
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Trading Hours */}
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Clock className="w-4 h-4 text-[#6B7F3A]" />
                          <h3 className="text-sm font-bold text-gray-900">Trading Hours</h3>
                        </div>
                        <div className="space-y-1.5">
                          {loc.hours.map((row, i) => {
                            const isToday = i === todayIndex;
                            return (
                              <div
                                key={row.day}
                                className={`flex items-center justify-between py-1.5 px-3 rounded-lg text-sm ${
                                  isToday ? 'bg-[#6B7F3A]/10' : ''
                                }`}
                              >
                                <span className={isToday ? 'font-bold text-[#6B7F3A]' : 'text-gray-600'}>
                                  {row.day}
                                  {isToday && (
                                    <span className="ml-2 text-[10px] bg-[#6B7F3A] text-white px-1.5 py-0.5 rounded-full">
                                      Today
                                    </span>
                                  )}
                                </span>
                                <span className={`${isToday ? 'font-bold text-gray-900' : 'text-gray-500'} ${row.hours === 'Closed' ? 'text-red-400' : ''}`}>
                                  {row.hours}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <a
                          href={loc.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-[#6B7F3A] text-[#6B7F3A] font-semibold text-sm hover:bg-[#6B7F3A] hover:text-white transition-colors"
                        >
                          <Navigation className="w-4 h-4" />
                          Get Directions
                        </a>
                        <a
                          href={`tel:${loc.phone}`}
                          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold text-sm hover:border-[#6B7F3A] hover:text-[#6B7F3A] transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          Call Now
                        </a>
                        <Link
                          to="/order"
                          onClick={() => handleOrderFromLocation(loc.id)}
                          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#6B7F3A] text-white font-semibold text-sm hover:bg-[#5a6d30] transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Order Here
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Comparison Table */}
        <div className="mt-16 bg-[#FAFAF5] rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">At a Glance</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-[#6B7F3A]/20">
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-400 uppercase tracking-wider"></th>
                  {locations.map(loc => (
                    <th key={loc.id} className="text-left py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#6B7F3A] flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <span className="font-bold text-gray-900 text-sm">{loc.shortName}</span>
                          {loc.comingSoon && (
                            <span className="ml-2 text-[10px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">
                              Coming Soon
                            </span>
                          )}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Address</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4 text-sm text-gray-700">{loc.address}, {loc.addressLine2}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Phone</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4">
                      {loc.comingSoon ? (
                        <span className="text-sm text-gray-400 italic">TBA</span>
                      ) : (
                        <a href={`tel:${loc.phone}`} className="text-sm text-[#6B7F3A] font-medium hover:underline">{loc.phoneFormatted}</a>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Email</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4">
                      {loc.comingSoon ? (
                        <span className="text-sm text-gray-400 italic">TBA</span>
                      ) : (
                        <a href={`mailto:${loc.email}`} className="text-sm text-[#6B7F3A] font-medium hover:underline">{loc.email}</a>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Mon – Wed</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4 text-sm text-gray-700">
                      {loc.comingSoon ? <span className="text-gray-400 italic">TBA</span> : loc.hours[0].hours}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Thu – Fri</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4 text-sm text-gray-700">
                      {loc.comingSoon ? <span className="text-gray-400 italic">TBA</span> : loc.hours[3].hours}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Saturday</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4 text-sm text-gray-700">
                      {loc.comingSoon ? <span className="text-gray-400 italic">TBA</span> : loc.hours[5].hours}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Sunday</td>
                  {locations.map(loc => (
                    <td key={loc.id} className="py-3 px-4 text-sm text-gray-700">
                      {loc.comingSoon ? <span className="text-gray-400 italic">TBA</span> : loc.hours[6].hours}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Ready to order?</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Order online from our Myer Centre store now. Tea Tree Plaza coming soon!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
            >
              View Full Menu
            </Link>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#6B7F3A] text-[#6B7F3A] font-bold rounded-full hover:bg-[#6B7F3A] hover:text-white transition-colors"
            >
              Order Online
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;