import React from 'react';
import { Link } from 'react-router-dom';
import { menuItems } from '@/data/menuData';

import { locations } from '@/data/locationData';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import MenuCard from '@/components/MenuCard';
import { ArrowRight, MapPin, Phone, Clock, ChevronRight, SlidersHorizontal, Truck, Navigation } from 'lucide-react';


const HERO_IMG = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938136651_57d38233.jpg';
const CATERING_IMG = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938302451_39f71d74.jpg';

const popularItems = menuItems.filter(i => i.popular).slice(0, 6);

const SquareIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
    <rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor"/>
  </svg>
);

const Home: React.FC = () => {
  const { setSelectedLocationId } = useLocationCtx();

  const getTodayHours = (loc: typeof locations[0]) => {
    const day = new Date().getDay();
    const idx = day === 0 ? 6 : day - 1;
    return loc.hours[idx]?.hours || 'Closed';
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Fresh pressed panini" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#6B7F3A] rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Now Open — Myer Centre, Adelaide</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Stay Fresh.<br />
              <span className="text-[#A3B86C]">Stay Pressed.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mt-6 max-w-lg leading-relaxed">
              Adelaide's best paninis — made to order with premium local produce and artisan bread. Myer Centre open now, Tea Tree Plaza coming soon.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/order"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-all hover:scale-105 text-lg"
              >
                <SquareIcon className="w-5 h-5" />
                Order Online
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/20 text-lg"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Fan Favourites</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Best Sellers</h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-[#6B7F3A] font-semibold hover:gap-3 transition-all"
            >
              View Full Menu
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map(item => (
              <MenuCard key={item.id} item={item} showAvailability />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 sm:py-28 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Simple as 1-2-3</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">How Ordering Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: MapPin,
                step: '01',
                title: 'Visit Myer Centre',
                desc: 'Find us at Myer Centre, Rundle Mall UG Level, in the heart of Adelaide CBD.',
              },
              {
                icon: SlidersHorizontal,
                step: '02',
                title: 'Order on Square',
                desc: 'Browse the menu, customise your order, and pay securely through Square.',
              },
              {
                icon: Truck,
                step: '03',
                title: 'Pick Up or Deliver',
                desc: 'Grab it fresh from the counter or get it delivered straight to your door.',
              },
            ].map((s, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 mx-auto bg-[#6B7F3A]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#6B7F3A] transition-colors">
                  <s.icon className="w-8 h-8 text-[#6B7F3A] group-hover:text-white transition-colors" />
                </div>
                <span className="text-[#6B7F3A] font-bold text-sm">{s.step}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-1 mb-3">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
            >
              <SquareIcon className="w-5 h-5" />
              Start Your Order
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CATERING CALLOUT */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={CATERING_IMG}
                alt="Catering platters"
                className="w-full rounded-3xl object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#6B7F3A] text-white px-6 py-4 rounded-2xl shadow-xl hidden sm:block">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm text-white/80">Events catered</div>
              </div>
            </div>
            <div>
              <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Catering</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Feeding a crew?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                From office lunches to birthday parties, our catering platters are the easiest way to feed a crowd. Available from our Myer Centre location.
              </p>

              <ul className="space-y-3 mb-8">
                {['Corporate lunches & meetings', 'Birthday parties & celebrations', 'Weddings & events', 'Team building & office catering'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-[#6B7F3A]/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#6B7F3A]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/catering"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
              >
                Get a Catering Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY — FRESH FROM PRESSED */}
      <section className="py-20 sm:py-28 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Made Fresh, Made Local</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Fresh From Pressed.</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Cold-pressed juices, handcrafted paninis, and freshly roasted coffee — a little taste of everything we love.
            </p>
          </div>

          {/* Top row: juice cans (tall) + two squares */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="relative rounded-3xl overflow-hidden group lg:row-span-2">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1780242979890_e90ee654.jpeg"
                alt="Pressed cold-pressed juices — Keep Shining"
                className="w-full h-full object-cover min-h-[320px] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">Cold-Pressed Juices</span>
                <h3 className="text-white text-xl font-bold">Keep Shining</h3>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden group lg:col-span-2 aspect-[16/10]">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1780242981827_45434805.jpeg"
                alt="Prosciutto, burrata, rocket and walnut panini"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">Handcrafted Paninis</span>
                <h3 className="text-white text-xl font-bold">Pressed to Perfection</h3>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden group lg:col-span-2 aspect-[16/10]">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1780242983166_9c855025.jpeg"
                alt="ST. ALi Italo Disco coffee beans"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">Freshly Roasted Coffee</span>
                <h3 className="text-white text-xl font-bold">ST. ALi — Rich &amp; Punchy</h3>
              </div>
            </div>
          </div>

          {/* Menu poster */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl border border-gray-200 overflow-hidden p-6 sm:p-10">
            <div className="flex justify-center">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1780242984320_57c326c4.jpeg"
                alt="Pressed. & Co full menu — Bowls, Paninos, Good Mood"
                className="w-full max-w-sm rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Bowls · Paninos · Good Mood</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">The Full Menu</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Salad bowls, burrata bowls, soul bowls and our famous range of paninos — all made fresh with quality
                ingredients. Made to make you feel good.
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
              >
                Explore the Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* LOCATIONS PREVIEW */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Find Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Visit Pressed.</h2>
            <p className="text-gray-500 mt-3">Open now at Myer Centre. Tea Tree Plaza opening soon.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {locations.map(loc => (
              <div
                key={loc.id}
                className={`rounded-2xl border overflow-hidden transition-all group ${
                  loc.comingSoon ? 'border-gray-200 opacity-80' : 'border-gray-200 hover:shadow-lg'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className={`w-full h-full object-cover transition-transform duration-500 ${loc.comingSoon ? '' : 'group-hover:scale-105'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <h3 className="text-xl font-bold text-white">{loc.name}</h3>
                    {loc.comingSoon && (
                      <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{loc.address}, {loc.addressLine2}</span>
                    </div>
                    {!loc.comingSoon && (
                      <>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                          <a href={`tel:${loc.phone}`} className="text-gray-600 text-sm hover:text-[#6B7F3A] transition-colors">
                            {loc.phoneFormatted}
                          </a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                          <span className="text-gray-600 text-sm">
                            Today: {getTodayHours(loc)}
                          </span>
                        </div>
                      </>
                    )}
                    {loc.comingSoon && (
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-400 text-sm italic">Opening hours to be announced</span>
                      </div>
                    )}
                  </div>
                  {loc.comingSoon ? (
                    <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 text-gray-400 font-semibold text-sm cursor-default">
                      Opening Soon — Stay Tuned!
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#6B7F3A] text-[#6B7F3A] font-semibold text-sm hover:bg-[#6B7F3A] hover:text-white transition-colors"
                      >
                        <Navigation className="w-4 h-4" />
                        Directions
                      </a>
                      <a
                        href={loc.orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6B7F3A] text-white font-semibold text-sm hover:bg-[#5a6d30] transition-colors"
                      >
                        <SquareIcon className="w-4 h-4" />
                        Order
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 text-[#6B7F3A] font-semibold hover:gap-3 transition-all"
            >
              View All Location Details & Hours
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;