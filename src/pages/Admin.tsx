import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import { locations as allLocations } from '@/data/locationData';
import { ShoppingBag, Utensils, RefreshCw, ChevronDown, Clock, CheckCircle2, Package, ArrowLeft, Loader2, Mail, Phone as PhoneIcon, User, Calendar, Users, MapPin, Store } from 'lucide-react';

interface Order {
  id: string;
  items: { id: string; name: string; price: number; quantity: number }[];
  total: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  status: string;
  location?: string;
  created_at: string;
}

interface CateringEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  people: number;
  delivery_type: string;
  delivery_address?: string;
  dietary: string[];
  notes: string;
  package: string;
  location?: string;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const statusOptions = ['new', 'confirmed', 'completed', 'cancelled'];

const getLocationName = (id?: string) => {
  if (!id) return 'Not specified';
  const loc = allLocations.find(l => l.id === id);
  return loc ? loc.shortName : id;
};

const Admin: React.FC = () => {
  const [tab, setTab] = useState<'orders' | 'catering'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [enquiries, setEnquiries] = useState<CateringEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filterLocation, setFilterLocation] = useState<string>('all');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [ordersRes, cateringRes] = await Promise.all([
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('catering_enquiries').select('*').order('created_at', { ascending: false }),
      ]);
      if (ordersRes.data) setOrders(ordersRes.data);
      if (cateringRes.data) setEnquiries(cateringRes.data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const updateOrderStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      const { error } = await supabase.from('orders').update({ status }).eq('id', id);
      if (!error) setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    } catch (err) { console.error(err); }
    finally { setUpdatingId(null); }
  };

  const updateEnquiryStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      const { error } = await supabase.from('catering_enquiries').update({ status }).eq('id', id);
      if (!error) setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    } catch (err) { console.error(err); }
    finally { setUpdatingId(null); }
  };

  const formatDate = (d: string) => {
    try { return new Date(d).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch { return d; }
  };

  const filteredOrders = filterLocation === 'all' ? orders : orders.filter(o => o.location === filterLocation);
  const filteredEnquiries = filterLocation === 'all' ? enquiries : enquiries.filter(e => e.location === filterLocation);

  const orderStats = {
    total: filteredOrders.length,
    new: filteredOrders.filter(o => o.status === 'new').length,
    confirmed: filteredOrders.filter(o => o.status === 'confirmed').length,
    completed: filteredOrders.filter(o => o.status === 'completed').length,
  };
  const enquiryStats = {
    total: filteredEnquiries.length,
    new: filteredEnquiries.filter(e => e.status === 'new').length,
    confirmed: filteredEnquiries.filter(e => e.status === 'confirmed').length,
    completed: filteredEnquiries.filter(e => e.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Link to="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 text-gray-500" /></Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500 text-sm mt-0.5">Manage orders and catering enquiries</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Location filter */}
              <div className="relative">
                <select
                  value={filterLocation}
                  onChange={e => setFilterLocation(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 rounded-full px-4 py-2 pr-8 text-sm font-medium text-gray-600 cursor-pointer focus:outline-none focus:border-[#6B7F3A]"
                >
                  <option value="all">All Locations</option>
                  {allLocations.map(loc => (
                    <option key={loc.id} value={loc.id}>{loc.shortName}</option>
                  ))}
                </select>
                <Store className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
              <button onClick={fetchData} disabled={loading} className="flex items-center gap-2 px-4 py-2 bg-[#6B7F3A] text-white rounded-full text-sm font-medium hover:bg-[#5a6d30] transition-colors disabled:opacity-60">
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Orders', value: orderStats.total, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
            { label: 'New Orders', value: orderStats.new, icon: Clock, color: 'text-orange-600 bg-orange-50' },
            { label: 'Catering Enquiries', value: enquiryStats.total, icon: Utensils, color: 'text-purple-600 bg-purple-50' },
            { label: 'New Enquiries', value: enquiryStats.new, icon: Clock, color: 'text-red-600 bg-red-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-gray-100">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}><stat.icon className="w-5 h-5" /></div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setTab('orders')} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${tab === 'orders' ? 'bg-[#6B7F3A] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            Orders {orderStats.new > 0 && <span className="ml-1.5 bg-white/20 text-white px-1.5 py-0.5 rounded-full text-xs">{orderStats.new}</span>}
          </button>
          <button onClick={() => setTab('catering')} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${tab === 'catering' ? 'bg-[#6B7F3A] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            Catering {enquiryStats.new > 0 && <span className="ml-1.5 bg-white/20 text-white px-1.5 py-0.5 rounded-full text-xs">{enquiryStats.new}</span>}
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 text-[#6B7F3A] animate-spin" /></div>
        ) : tab === 'orders' ? (
          /* Orders Tab */
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
                <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400">No orders {filterLocation !== 'all' ? `for ${getLocationName(filterLocation)}` : 'yet'}</p>
              </div>
            ) : filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-sm transition-shadow">
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#6B7F3A]/10 rounded-lg flex items-center justify-center"><Package className="w-5 h-5 text-[#6B7F3A]" /></div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">Order #{order.id.slice(0, 8)}</div>
                        <div className="text-xs text-gray-400">{formatDate(order.created_at)}</div>
                      </div>
                      {order.location && (
                        <span className="flex items-center gap-1 bg-[#6B7F3A]/10 text-[#6B7F3A] text-xs font-semibold px-2.5 py-1 rounded-full">
                          <Store className="w-3 h-3" />
                          {getLocationName(order.location)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status}</span>
                      <div className="relative">
                        <select
                          value={order.status}
                          onChange={e => updateOrderStatus(order.id, e.target.value)}
                          disabled={updatingId === order.id}
                          className="appearance-none bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-gray-600 cursor-pointer focus:outline-none focus:border-[#6B7F3A]"
                        >
                          {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600"><User className="w-3.5 h-3.5 text-gray-400" />{order.customer_name}</div>
                    <div className="flex items-center gap-2 text-gray-600"><Mail className="w-3.5 h-3.5 text-gray-400" />{order.customer_email}</div>
                    <div className="flex items-center gap-2 text-gray-600"><PhoneIcon className="w-3.5 h-3.5 text-gray-400" />{order.customer_phone}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                    {order.items.map((item, j) => (
                      <div key={j} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.quantity}x {item.name}</span>
                        <span className="text-gray-800 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t border-gray-200 pt-1.5 flex justify-between font-bold text-sm">
                      <span>Total</span><span className="text-[#6B7F3A]">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Catering Tab */
          <div className="space-y-4">
            {filteredEnquiries.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
                <Utensils className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400">No catering enquiries {filterLocation !== 'all' ? `for ${getLocationName(filterLocation)}` : 'yet'}</p>
              </div>
            ) : filteredEnquiries.map(enq => (
              <div key={enq.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-sm transition-shadow">
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center"><Utensils className="w-5 h-5 text-purple-600" /></div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{enq.name}</div>
                        <div className="text-xs text-gray-400">{formatDate(enq.created_at)}</div>
                      </div>
                      {enq.location && (
                        <span className="flex items-center gap-1 bg-[#6B7F3A]/10 text-[#6B7F3A] text-xs font-semibold px-2.5 py-1 rounded-full">
                          <Store className="w-3 h-3" />
                          {getLocationName(enq.location)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[enq.status] || 'bg-gray-100 text-gray-600'}`}>{enq.status}</span>
                      <div className="relative">
                        <select
                          value={enq.status}
                          onChange={e => updateEnquiryStatus(enq.id, e.target.value)}
                          disabled={updatingId === enq.id}
                          className="appearance-none bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-gray-600 cursor-pointer focus:outline-none focus:border-[#6B7F3A]"
                        >
                          {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600"><Mail className="w-3.5 h-3.5 text-gray-400" />{enq.email}</div>
                    <div className="flex items-center gap-2 text-gray-600"><PhoneIcon className="w-3.5 h-3.5 text-gray-400" />{enq.phone}</div>
                    <div className="flex items-center gap-2 text-gray-600"><Calendar className="w-3.5 h-3.5 text-gray-400" />{enq.date} at {enq.time}</div>
                    <div className="flex items-center gap-2 text-gray-600"><Users className="w-3.5 h-3.5 text-gray-400" />{enq.people} people</div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {enq.package && <span className="bg-[#6B7F3A]/10 text-[#6B7F3A] text-xs font-semibold px-3 py-1 rounded-full">{enq.package}</span>}
                    <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full capitalize flex items-center gap-1"><MapPin className="w-3 h-3" />{enq.delivery_type}</span>
                    {enq.dietary?.map((d, i) => <span key={i} className="bg-amber-50 text-amber-700 text-xs font-medium px-2.5 py-1 rounded-full">{d}</span>)}
                  </div>
                  {enq.delivery_type === 'delivery' && enq.delivery_address && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>Deliver to: {enq.delivery_address}</span>
                    </div>
                  )}
                  {enq.notes && <div className="mt-3 bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic">"{enq.notes}"</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
