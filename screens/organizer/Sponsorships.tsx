import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { 
  ArrowLeft, Search, CheckCircle, XCircle, Plus, 
  Users, DollarSign, Package, MoreVertical,
  Filter, X, Save
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';
import { MOCK_EVENTS } from '../../constants';

// Mock Data
const MOCK_STATS = {
  revenue: '12,500 TND',
  activeSponsors: 15,
  pendingRequests: 3,
  employeeVolunteers: 142
};

const MOCK_SPONSORS = [
  { id: 1, name: 'TechCorp', industry: 'Technology', events: 3, totalContributed: '1,500 TND', status: 'Active', employees: 45, email: 'contact@techcorp.com', description: 'Leading tech solutions provider committed to sustainability.' },
  { id: 2, name: 'Local Cafe', industry: 'Food & Bev', events: 5, totalContributed: '800 TND', status: 'Active', employees: 12, email: 'owner@localcafe.com', description: 'Fresh coffee, fresher planet.' },
  { id: 3, name: 'EcoSupplies', industry: 'Retail', events: 2, totalContributed: '2,000 TND', status: 'Active', employees: 8, email: 'sales@ecosupplies.com', description: 'Providing eco-friendly alternatives.' },
  { id: 4, name: 'Green Energy', industry: 'Energy', events: 0, totalContributed: '0 TND', status: 'Inactive', employees: 0, email: 'info@greenenergy.com', description: 'Renewable energy for a better future.' },
];

const MOCK_REQUESTS = [
  { id: 101, sponsor: 'Burger King', type: 'Event Sponsorship', eventId: 'e1', eventName: 'Coastal Cleanup at Marina Beach', amount: '500 TND', date: '2h ago' },
  { id: 102, sponsor: 'Office Depot', type: 'Supplies', eventId: 'e2', eventName: 'Park Restoration Project', amount: '20 Kits', date: '5h ago' },
  { id: 103, sponsor: 'Cloud Systems', type: 'Gold Package', eventId: 'e1', eventName: 'Coastal Cleanup at Marina Beach', amount: '300 TND/mo', date: '1d ago' },
];

const MOCK_PACKAGES_DATA = [
  { id: 1, name: 'Gold Tier', price: '500 TND', benefits: ['Logo on Banners', 'Social Media Shoutout', 'VIP Booth'] },
  { id: 2, name: 'Silver Tier', price: '250 TND', benefits: ['Logo on Website', 'Social Media Mention'] },
  { id: 3, name: 'Bronze Tier', price: '100 TND', benefits: ['Logo on Website'] },
  { id: 4, name: 'Supply Partner', price: 'In-Kind', benefits: ['Certificate of Appreciate'] },
];

const OrganizerSponsorships = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [requests, setRequests] = useState(MOCK_REQUESTS);
  
  // Modals State
  const [showAddSponsorModal, setShowAddSponsorModal] = useState(false);
  
  // Package Management State
  const [packages, setPackages] = useState(MOCK_PACKAGES_DATA);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState<any>(null);
  const [pkgForm, setPkgForm] = useState({ name: '', price: '', benefits: '' });

  // Sponsor Assignment State
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedSponsorForAssign, setSelectedSponsorForAssign] = useState<any>(null);
  
  // Sponsor Details State
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [viewingSponsor, setViewingSponsor] = useState<any>(null);

  // --- Handlers ---

  const handleRequest = (req: any, action: 'approve' | 'reject') => {
    if (action === 'approve') {
       // Logic: Automatically add sponsor to event details in memory
       const event = MOCK_EVENTS.find(e => e.id === req.eventId);
       if (event) {
          if (!event.sponsors) event.sponsors = [];
          // Check if already exists to avoid dupes
          if (!event.sponsors.find(s => s.name === req.sponsor)) {
             event.sponsors.push({ name: req.sponsor, logo: `https://ui-avatars.com/api/?name=${req.sponsor}&background=random` });
             alert(`Approved! ${req.sponsor} has been added to "${event.title}" sponsors list.`);
          } else {
             alert(`Approved! ${req.sponsor} is already a sponsor for this event.`);
          }
       } else {
          alert(`Approved! (Event data not found for ID ${req.eventId})`);
       }
    }
    setRequests(requests.filter(r => r.id !== req.id));
  };

  const openPackageModal = (pkg?: any) => {
     if (pkg) {
        setEditingPackage(pkg);
        setPkgForm({ name: pkg.name, price: pkg.price, benefits: pkg.benefits.join(', ') });
     } else {
        setEditingPackage(null);
        setPkgForm({ name: '', price: '', benefits: '' });
     }
     setShowPackageModal(true);
  };

  const savePackage = () => {
     const benefitsArray = pkgForm.benefits.split(',').map(b => b.trim()).filter(b => b);
     if (editingPackage) {
        setPackages(packages.map(p => p.id === editingPackage.id ? { ...p, ...pkgForm, benefits: benefitsArray } : p));
     } else {
        setPackages([...packages, { id: Date.now(), ...pkgForm, benefits: benefitsArray }]);
     }
     setShowPackageModal(false);
  };

  const openAssignModal = (sponsor: any) => {
     setSelectedSponsorForAssign(sponsor);
     setShowAssignModal(true);
  };

  const confirmAssignment = (eventName: string) => {
     // Mock Assignment Logic
     alert(`Successfully assigned ${selectedSponsorForAssign?.name} to ${eventName}`);
     setShowAssignModal(false);
     setSelectedSponsorForAssign(null);
  };

  const openDetailsModal = (sponsor: any) => {
     setViewingSponsor(sponsor);
     setShowDetailsModal(true);
  };

  // --- Renderers ---

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
           <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-2">
              <DollarSign size={20} />
           </div>
           <p className="text-2xl font-bold text-gray-900">{MOCK_STATS.revenue}</p>
           <p className="text-xs text-gray-500 font-medium">Total Raised</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
           <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-2">
              <Users size={20} />
           </div>
           <p className="text-2xl font-bold text-gray-900">{MOCK_STATS.employeeVolunteers}</p>
           <p className="text-xs text-gray-500 font-medium">Employee Participation</p>
        </div>
      </div>

      {/* Impact Chart Placeholder */}
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Sponsorship Performance</h3>
            <select className="bg-gray-50 text-xs font-bold p-2 rounded-lg border-none outline-none">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
         </div>
         <div className="h-40 flex items-end justify-between gap-2 px-2">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
               <div key={i} className="w-full bg-green-50 rounded-t-lg relative group">
                  <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-green-500 rounded-t-lg transition-all group-hover:bg-green-600"></div>
               </div>
            ))}
         </div>
         <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
            <span>Jan</span><span>Jun</span><span>Dec</span>
         </div>
      </div>

      {/* Recent Activity / Pending Requests Preview */}
      <div>
         <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900">Pending Requests</h3>
            <button 
              onClick={() => setActiveTab('Requests')} 
              className="text-xs text-green-600 font-bold hover:underline"
            >
              View All ({requests.length})
            </button>
         </div>
         <div className="space-y-3">
            {requests.slice(0, 2).map(req => (
               <div key={req.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center">
                  <div>
                     <h4 className="font-bold text-gray-900 text-sm">{req.sponsor}</h4>
                     <p className="text-xs text-gray-500">{req.type}</p>
                  </div>
                  <div className="flex gap-2">
                     <button onClick={() => handleRequest(req, 'reject')} className="p-2 bg-red-50 text-red-500 rounded-full hover:bg-red-100"><XCircle size={18} /></button>
                     <button onClick={() => handleRequest(req, 'approve')} className="p-2 bg-green-50 text-green-500 rounded-full hover:bg-green-100"><CheckCircle size={18} /></button>
                  </div>
               </div>
            ))}
            {requests.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No pending requests.</p>}
         </div>
      </div>
    </div>
  );

  const renderSponsors = () => (
    <div className="space-y-4 animate-in fade-in duration-500">
       <div className="flex gap-2 mb-2">
          <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <input type="text" placeholder="Search sponsors..." className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/50" />
          </div>
          <button className="bg-white border border-gray-200 p-3 rounded-xl text-gray-600 hover:bg-gray-50">
             <Filter size={20} />
          </button>
       </div>

       {MOCK_SPONSORS.map(sponsor => (
          <div key={sponsor.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 font-bold text-lg">
                      {sponsor.name.substring(0, 2).toUpperCase()}
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900">{sponsor.name}</h4>
                      <p className="text-xs text-gray-500">{sponsor.industry}</p>
                   </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${sponsor.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                   {sponsor.status}
                </span>
             </div>
             
             <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50 p-2 rounded-lg text-center">
                   <p className="text-xs text-gray-500">Contributed</p>
                   <p className="font-bold text-gray-900 text-sm">{sponsor.totalContributed}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg text-center">
                   <p className="text-xs text-gray-500">Employees</p>
                   <p className="font-bold text-gray-900 text-sm">{sponsor.employees}</p>
                </div>
             </div>

             <div className="flex gap-2">
                <Button variant="outline" className="text-xs py-2 h-auto" onClick={() => openAssignModal(sponsor)}>Assign Event</Button>
                <Button className="text-xs py-2 h-auto" onClick={() => openDetailsModal(sponsor)}>View Details</Button>
             </div>
          </div>
       ))}
    </div>
  );

  const renderRequests = () => (
    <div className="space-y-4 animate-in fade-in duration-500">
       {requests.length > 0 ? requests.map(req => (
          <div key={req.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-2">
                <div>
                   <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md mb-2 inline-block">{req.type}</span>
                   <h4 className="font-bold text-gray-900 text-lg">{req.sponsor}</h4>
                </div>
                <span className="text-xs text-gray-400">{req.date}</span>
             </div>
             
             <div className="space-y-1 mb-4">
                <p className="text-sm text-gray-600"><span className="font-semibold">Target:</span> {req.eventName}</p>
                <p className="text-sm text-gray-600"><span className="font-semibold">Offer:</span> {req.amount}</p>
             </div>

             <div className="flex gap-3">
                <button 
                  onClick={() => handleRequest(req, 'reject')}
                  className="flex-1 py-3 border border-red-200 bg-red-50 text-red-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                >
                   <XCircle size={18} /> Reject
                </button>
                <button 
                  onClick={() => handleRequest(req, 'approve')}
                  className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-green-200"
                >
                   <CheckCircle size={18} /> Approve
                </button>
             </div>
          </div>
       )) : (
         <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
               <CheckCircle size={32} />
            </div>
            <p className="text-gray-500 font-medium">All caught up!</p>
            <p className="text-sm text-gray-400">No pending sponsorship requests.</p>
         </div>
       )}
    </div>
  );

  const renderPackages = () => (
     <div className="space-y-4 animate-in fade-in duration-500">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-4">
           <div className="flex gap-3">
              <Package className="text-blue-600 shrink-0" size={20} />
              <div>
                 <h4 className="font-bold text-blue-900 text-sm">Manage Tiers</h4>
                 <p className="text-xs text-blue-700 mt-1">Create standardized packages for sponsors to choose from.</p>
              </div>
           </div>
        </div>

        {packages.map(pkg => (
           <div key={pkg.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-3">
                 <div>
                    <h4 className="font-bold text-gray-900">{pkg.name}</h4>
                    <p className="text-lg font-bold text-green-600">{pkg.price}</p>
                 </div>
                 <button onClick={() => openPackageModal(pkg)} className="text-gray-400 hover:bg-gray-50 p-1 rounded-full"><MoreVertical size={20} /></button>
              </div>
              
              <ul className="space-y-2 mb-4">
                 {pkg.benefits.map((b, i) => (
                    <li key={i} className="text-xs text-gray-600 flex items-center gap-2">
                       <CheckCircle size={12} className="text-green-500" /> {b}
                    </li>
                 ))}
              </ul>
              
              <Button variant="outline" className="text-xs h-9" onClick={() => openPackageModal(pkg)}>Edit Package</Button>
           </div>
        ))}

        <button 
          onClick={() => openPackageModal()}
          className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold text-sm flex items-center justify-center gap-2 hover:border-green-400 hover:text-green-500 transition-colors"
        >
           <Plus size={20} /> Create New Package
        </button>
     </div>
  );

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-2 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Sponsorships</h1>
            </div>
            <button 
               onClick={() => setShowAddSponsorModal(true)}
               className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
               <Plus size={24} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 border-b border-gray-100">
             {['Dashboard', 'Sponsors', 'Requests', 'Packages'].map(tab => (
                <button
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`pb-2 text-sm font-bold whitespace-nowrap transition-colors relative ${
                      activeTab === tab ? 'text-green-600' : 'text-gray-400 hover:text-gray-600'
                   }`}
                >
                   {tab}
                   {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full"></div>
                   )}
                   {tab === 'Requests' && requests.length > 0 && (
                      <span className="ml-1.5 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{requests.length}</span>
                   )}
                </button>
             ))}
          </div>
       </div>

       <div className="p-6 pb-24 bg-gray-50 min-h-[calc(100vh-140px)]">
          {activeTab === 'Dashboard' && renderDashboard()}
          {activeTab === 'Sponsors' && renderSponsors()}
          {activeTab === 'Requests' && renderRequests()}
          {activeTab === 'Packages' && renderPackages()}
       </div>

        {/* Add Sponsor Modal */}
        {showAddSponsorModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Add New Sponsor</h3>
                        <button onClick={() => setShowAddSponsorModal(false)}><XCircle className="text-gray-400" /></button>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Company Name</label>
                            <Input placeholder="e.g. Acme Corp" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Industry</label>
                            <Input placeholder="e.g. Technology" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Contact Email</label>
                            <Input placeholder="contact@company.com" />
                        </div>
                        <div className="pt-2">
                            <Button onClick={() => setShowAddSponsorModal(false)}>Create Account</Button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Create/Edit Package Modal */}
        {showPackageModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">{editingPackage ? 'Edit Package' : 'Create Package'}</h3>
                        <button onClick={() => setShowPackageModal(false)}><XCircle className="text-gray-400" /></button>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Package Name</label>
                            <Input 
                                value={pkgForm.name} 
                                onChange={(e) => setPkgForm({...pkgForm, name: e.target.value})} 
                                placeholder="e.g. Diamond Tier" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Price (TND)</label>
                            <Input 
                                value={pkgForm.price} 
                                onChange={(e) => setPkgForm({...pkgForm, price: e.target.value})} 
                                placeholder="e.g. 1000" 
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Benefits (comma separated)</label>
                            <Input 
                                value={pkgForm.benefits} 
                                onChange={(e) => setPkgForm({...pkgForm, benefits: e.target.value})} 
                                placeholder="e.g. Logo on shirt, VIP seat" 
                            />
                        </div>
                        <div className="pt-2">
                            <Button onClick={savePackage} className="gap-2">
                                <Save size={18} /> {editingPackage ? 'Save Changes' : 'Create Package'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Assign Event Modal */}
        {showAssignModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Assign Event</h3>
                        <button onClick={() => setShowAssignModal(false)}><XCircle className="text-gray-400" /></button>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">Select an event to assign <b>{selectedSponsorForAssign?.name}</b> as a sponsor.</p>
                    <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
                        {MOCK_EVENTS.map(event => (
                            <div 
                                key={event.id} 
                                onClick={() => confirmAssignment(event.title)}
                                className="p-3 border border-gray-200 rounded-xl hover:bg-green-50 hover:border-green-200 cursor-pointer flex items-center gap-3"
                            >
                                <img src={event.image} className="w-10 h-10 rounded-lg object-cover" />
                                <div>
                                    <h4 className="font-bold text-sm text-gray-900">{event.title}</h4>
                                    <p className="text-xs text-gray-500">{event.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* Sponsor Details Modal */}
        {showDetailsModal && viewingSponsor && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Sponsor Details</h3>
                        <button onClick={() => setShowDetailsModal(false)}><XCircle className="text-gray-400" /></button>
                    </div>
                    
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-gray-500 mb-3">
                            {viewingSponsor.name.substring(0,2).toUpperCase()}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{viewingSponsor.name}</h2>
                        <p className="text-sm text-gray-500">{viewingSponsor.industry}</p>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-gray-50 p-3 rounded-xl">
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">About</p>
                            <p className="text-sm text-gray-700">{viewingSponsor.description}</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-gray-50 p-3 rounded-xl">
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">Contributed</p>
                                <p className="font-bold text-gray-900">{viewingSponsor.totalContributed}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-xl">
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">Status</p>
                                <p className={`font-bold ${viewingSponsor.status === 'Active' ? 'text-green-600' : 'text-gray-500'}`}>{viewingSponsor.status}</p>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Contact</p>
                            <p className="text-sm text-blue-600 font-medium">{viewingSponsor.email}</p>
                        </div>
                    </div>
                    
                    <div className="mt-6">
                        <Button variant="outline" onClick={() => setShowDetailsModal(false)}>Close</Button>
                    </div>
                </div>
            </div>
        )}
    </Layout>
  );
};

export default OrganizerSponsorships;