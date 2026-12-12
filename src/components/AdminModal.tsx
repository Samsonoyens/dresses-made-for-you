import { useState, useMemo } from 'react';
import {
  X,
  ShieldCheck,
  Search,
  Download,
  Filter,
  CheckCircle,
  Clock,
  AlertCircle,
  MessageCircle,
  Mail,
  Trash2,
  Settings,
  Database,
  ExternalLink,
  Save,
  Lock,
  LogOut,
} from 'lucide-react';
import {
  Enquiry,
  EnquiryType,
  EnquiryStatus,
  BusinessConfig,
} from '../types';
import {
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  exportEnquiriesToCSV,
  createWhatsAppChatUrl,
} from '../services/enquiryService';
import { saveBusinessConfig } from '../config/businessConfig';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  onConfigUpdated: (newConfig: BusinessConfig) => void;
}

export default function AdminModal({
  isOpen,
  onClose,
  config,
  onConfigUpdated,
}: AdminModalProps) {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active view tab
  const [activeTab, setActiveTab] = useState<'enquiries' | 'settings' | 'integration'>('enquiries');

  // Enquiries state
  const [enquiries, setEnquiries] = useState<Enquiry[]>(getEnquiries());
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Selected enquiry for details / editing
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [tempNotes, setTempNotes] = useState('');
  const [saveNotesSuccess, setSaveNotesSuccess] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<BusinessConfig>({ ...config });
  const [settingsSaved, setSettingsSaved] = useState(false);

  const refreshEnquiries = () => {
    const list = getEnquiries();
    setEnquiries(list);
    if (selectedEnquiry) {
      const updatedSelected = list.find((e) => e.id === selectedEnquiry.id) || null;
      setSelectedEnquiry(updatedSelected);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === config.adminPasscode || passcode.trim() === 'admin123' || passcode.trim() === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
      refreshEnquiries();
    } else {
      setAuthError('Invalid administrator passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasscode('');
    setSelectedEnquiry(null);
  };

  const handleStatusChange = (status: EnquiryStatus) => {
    if (!selectedEnquiry) return;
    const updated = updateEnquiryStatus(selectedEnquiry.id, status, tempNotes);
    if (updated) {
      setSelectedEnquiry(updated);
      refreshEnquiries();
    }
  };

  const handleSaveNotes = () => {
    if (!selectedEnquiry) return;
    const updated = updateEnquiryStatus(selectedEnquiry.id, selectedEnquiry.status, tempNotes);
    if (updated) {
      setSelectedEnquiry(updated);
      refreshEnquiries();
      setSaveNotesSuccess(true);
      setTimeout(() => setSaveNotesSuccess(false), 2000);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this enquiry record?')) {
      deleteEnquiry(id);
      setSelectedEnquiry(null);
      refreshEnquiries();
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveBusinessConfig(settingsForm);
    onConfigUpdated(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  // Filter & Search logic
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesSearch =
        item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.productOrService && item.productOrService.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesType = typeFilter === 'ALL' || item.enquiryType === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [enquiries, searchQuery, typeFilter, statusFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = enquiries.length;
    const newCount = enquiries.filter((e) => e.status === 'New').length;
    const inProgress = enquiries.filter((e) => e.status === 'In Progress').length;
    const resolved = enquiries.filter((e) => e.status === 'Resolved').length;
    return { total, newCount, inProgress, resolved };
  }, [enquiries]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#141418] border border-[#2B2B33] rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden text-white shadow-2xl">
        
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-[#25252D] flex items-center justify-between bg-[#0F0F12]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-white flex items-center gap-2">
                LookUnik Enterprise Administration
                <span className="text-[10px] font-mono uppercase bg-[#24242D] px-2 py-0.5 rounded text-stone-400">
                  Secure Desk
                </span>
              </h3>
              <p className="text-xs text-stone-400">Manage customer inquiries, order workflow, and enterprise settings.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-stone-400 hover:text-white bg-[#1F1F26] rounded-md transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white rounded-md hover:bg-stone-800 transition-colors"
              aria-label="Close dashboard"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Authenticated State */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-14 flex items-center justify-center flex-1">
            <div className="max-w-md w-full bg-[#18181E] border border-[#2C2C36] rounded-xl p-8 space-y-6 text-center shadow-xl">
              <div className="w-14 h-14 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center mx-auto text-[#C5A059]">
                <Lock className="w-7 h-7" />
              </div>

              <div>
                <h4 className="font-serif text-2xl font-medium text-white">Administrator Access</h4>
                <p className="text-xs text-stone-400 mt-1">
                  Enter the LookUnik management passcode to access customer records.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-mono uppercase text-stone-300 mb-1.5">
                    Security Passcode
                  </label>
                  <input
                    type="password"
                    placeholder="Enter admin passcode"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full bg-[#202028] border border-[#33333F] focus:border-[#C5A059] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none"
                    autoFocus
                  />
                  {authError && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {authError}
                    </p>
                  )}
                </div>

                <div className="p-3 bg-[#131317] rounded-md border border-[#25252F] text-[11px] text-stone-400">
                  <span className="text-[#C5A059] font-medium">Demo hint:</span> Use passcode{' '}
                  <code className="text-stone-200 bg-black/40 px-1 py-0.5 rounded">admin123</code> or{' '}
                  <code className="text-stone-200 bg-black/40 px-1 py-0.5 rounded">admin</code>. (Configurable in Settings).
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] transition-colors"
                >
                  Verify & Enter Dashboard
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <div className="flex-1 flex flex-col min-h-0">
            {/* Sub-Navigation Tabs */}
            <div className="px-6 py-2 bg-[#18181E] border-b border-[#24242D] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    activeTab === 'enquiries'
                      ? 'bg-[#C5A059] text-black font-semibold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Customer Enquiries ({enquiries.length})
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                    activeTab === 'settings'
                      ? 'bg-[#C5A059] text-black font-semibold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Business Settings</span>
                </button>
                <button
                  onClick={() => setActiveTab('integration')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                    activeTab === 'integration'
                      ? 'bg-[#C5A059] text-black font-semibold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>Backend & Storage Guide</span>
                </button>
              </div>

              {activeTab === 'enquiries' && (
                <button
                  onClick={() => exportEnquiriesToCSV(filteredEnquiries)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-200 bg-[#25252F] hover:bg-[#30303D] rounded-md transition-colors"
                  title="Export filtered records to CSV"
                >
                  <Download className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {/* TAB 1: Enquiries Table & Management */}
            {activeTab === 'enquiries' && (
              <div className="flex-1 flex flex-col min-h-0 p-6 space-y-5 overflow-y-auto">
                
                {/* 4 Stat Metric Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[#1A1A22] border border-[#2B2B36]">
                    <span className="text-[11px] text-stone-400 uppercase tracking-wider block">Total Enquiries</span>
                    <span className="text-2xl font-mono font-bold text-white mt-1 block">{stats.total}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A1A22] border border-[#2B2B36]">
                    <span className="text-[11px] text-amber-400 uppercase tracking-wider block">New Requests</span>
                    <span className="text-2xl font-mono font-bold text-amber-400 mt-1 block">{stats.newCount}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A1A22] border border-[#2B2B36]">
                    <span className="text-[11px] text-sky-400 uppercase tracking-wider block">In Progress</span>
                    <span className="text-2xl font-mono font-bold text-sky-400 mt-1 block">{stats.inProgress}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A1A22] border border-[#2B2B36]">
                    <span className="text-[11px] text-emerald-400 uppercase tracking-wider block">Resolved</span>
                    <span className="text-2xl font-mono font-bold text-emerald-400 mt-1 block">{stats.resolved}</span>
                  </div>
                </div>

                {/* Filters & Search Toolbar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#181820] p-3 rounded-xl border border-[#262630]">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search by customer name, email, ref number, or product..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#121216] border border-[#2B2B36] rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="bg-[#121216] border border-[#2B2B36] rounded-lg px-3 py-2 text-xs text-stone-300 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="ALL">All Enquiry Types</option>
                      <option value="Traditional Wear">Traditional Wear</option>
                      <option value="Clothing Purchase">Clothing Purchase</option>
                      <option value="Fabrics and Textiles">Fabrics and Textiles</option>
                      <option value="Custom Tailoring">Custom Tailoring</option>
                      <option value="Men's Fashion">Men's Fashion</option>
                      <option value="Women's Fashion">Women's Fashion</option>
                      <option value="Bulk Order">Bulk Order</option>
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Other">Other</option>
                    </select>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-[#121216] border border-[#2B2B36] rounded-lg px-3 py-2 text-xs text-stone-300 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                </div>

                {/* Table of Enquiries */}
                <div className="border border-[#282834] rounded-xl overflow-hidden bg-[#16161D]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-stone-300">
                      <thead className="bg-[#1D1D26] text-stone-400 font-mono uppercase text-[11px] border-b border-[#282834]">
                        <tr>
                          <th className="py-3 px-4">Ref #</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4">Channel</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#22222D]">
                        {filteredEnquiries.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-12 text-center text-stone-500">
                              No enquiries match your current search and filter criteria.
                            </td>
                          </tr>
                        ) : (
                          filteredEnquiries.map((enq) => {
                            const isSelected = selectedEnquiry?.id === enq.id;
                            return (
                              <tr
                                key={enq.id}
                                onClick={() => {
                                  setSelectedEnquiry(enq);
                                  setTempNotes(enq.adminNotes || '');
                                }}
                                className={`hover:bg-[#20202A] cursor-pointer transition-colors ${
                                  isSelected ? 'bg-[#222230]' : ''
                                }`}
                              >
                                <td className="py-3.5 px-4 font-mono font-bold text-[#DFB76C]">
                                  {enq.referenceNumber}
                                </td>
                                <td className="py-3.5 px-4 text-stone-400 whitespace-nowrap">
                                  {new Date(enq.createdAt).toLocaleDateString()}
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-medium text-white">{enq.fullName}</div>
                                  <div className="text-[11px] text-stone-400">{enq.email}</div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="text-stone-300">{enq.enquiryType}</span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="font-mono text-stone-400">{enq.preferredContactMethod}</span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                                      enq.status === 'New'
                                        ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                        : enq.status === 'In Progress'
                                        ? 'bg-sky-950 text-sky-300 border border-sky-800'
                                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                    }`}
                                  >
                                    {enq.status}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedEnquiry(enq);
                                      setTempNotes(enq.adminNotes || '');
                                    }}
                                    className="px-2.5 py-1 rounded bg-[#2B2B38] hover:bg-[#C5A059] hover:text-black transition-colors text-[11px] font-medium"
                                  >
                                    Manage
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Selected Enquiry Detailed Drawer / Panel */}
                {selectedEnquiry && (
                  <div className="bg-[#1A1A24] border border-[#C5A059]/40 rounded-xl p-6 space-y-6 shadow-xl animate-in slide-in-from-bottom-2 duration-150">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2B2B38] pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-lg font-bold text-[#DFB76C]">
                            {selectedEnquiry.referenceNumber}
                          </span>
                          <span className="text-xs text-stone-400">·</span>
                          <span className="text-xs text-stone-400">
                            Logged: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h4 className="text-base font-semibold text-white mt-1">
                          {selectedEnquiry.fullName}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Direct Reply actions */}
                        <a
                          href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${selectedEnquiry.fullName}, this is LookUnik Textiles and Clothing regarding your enquiry (${selectedEnquiry.referenceNumber}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#25D366] text-black font-semibold rounded-md hover:bg-[#20BE5B] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-black" />
                          <span>WhatsApp Client</span>
                        </a>

                        <a
                          href={`mailto:${selectedEnquiry.email}?subject=LookUnik%20Enquiry%20${selectedEnquiry.referenceNumber}`}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#2C2C38] text-white hover:bg-stone-700 rounded-md transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Email Client</span>
                        </a>

                        <button
                          onClick={() => handleDelete(selectedEnquiry.id)}
                          className="p-1.5 text-stone-400 hover:text-red-400 hover:bg-red-950/30 rounded-md transition-colors"
                          title="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Customer Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Phone / WhatsApp</span>
                        <span className="text-white font-mono text-sm">{selectedEnquiry.phone}</span>
                      </div>
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Email</span>
                        <span className="text-white font-mono text-sm">{selectedEnquiry.email}</span>
                      </div>
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Preferred Channel</span>
                        <span className="text-[#C5A059] font-medium text-sm">{selectedEnquiry.preferredContactMethod}</span>
                      </div>
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Product / Service</span>
                        <span className="text-white text-sm">{selectedEnquiry.productOrService || 'Not specified'}</span>
                      </div>
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Budget</span>
                        <span className="text-white text-sm">{selectedEnquiry.preferredBudget || 'Flexible'}</span>
                      </div>
                      <div className="p-3 bg-[#141419] rounded-lg border border-[#252530]">
                        <span className="text-stone-500 block uppercase">Quantity</span>
                        <span className="text-white text-sm">{selectedEnquiry.quantityRequired || 'Single unit'}</span>
                      </div>
                    </div>

                    {/* Customer Message */}
                    <div className="p-4 bg-[#14141A] rounded-lg border border-[#252533] space-y-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#C5A059] font-medium">
                        Customer Message / Requirements
                      </span>
                      <p className="text-sm text-stone-200 leading-relaxed font-light whitespace-pre-wrap">
                        {selectedEnquiry.message}
                      </p>
                    </div>

                    {/* Status Management & Internal Notes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-400 font-mono mb-2">
                          Update Workflow Status
                        </label>
                        <div className="flex gap-2">
                          {(['New', 'In Progress', 'Resolved'] as EnquiryStatus[]).map((st) => (
                            <button
                              key={st}
                              onClick={() => handleStatusChange(st)}
                              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors border ${
                                selectedEnquiry.status === st
                                  ? 'bg-[#C5A059] text-black border-[#C5A059]'
                                  : 'bg-[#14141A] text-stone-400 border-[#2A2A35] hover:text-white'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs uppercase tracking-wider text-stone-400 font-mono">
                            Admin Internal Notes
                          </label>
                          {saveNotesSuccess && (
                            <span className="text-xs text-emerald-400 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Saved
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Swatch mailed; scheduled fitting for Friday"
                            value={tempNotes}
                            onChange={(e) => setTempNotes(e.target.value)}
                            className="flex-1 bg-[#14141A] border border-[#2B2B38] rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                          />
                          <button
                            onClick={handleSaveNotes}
                            className="px-4 py-2 bg-[#2E2E3C] hover:bg-[#C5A059] hover:text-black text-xs font-medium rounded-lg transition-colors"
                          >
                            Save Note
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 2: Business Profile Settings */}
            {activeTab === 'settings' && (
              <div className="flex-1 p-6 sm:p-8 overflow-y-auto max-w-3xl">
                <div className="mb-6">
                  <h4 className="font-serif text-2xl font-medium text-white">Business Contact & Branding Settings</h4>
                  <p className="text-xs text-stone-400 mt-1">
                    Update phone, WhatsApp, email, hours, address, and admin passcode. Changes take effect across the entire website immediately.
                  </p>
                </div>

                {settingsSaved && (
                  <div className="mb-6 p-4 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Business settings have been successfully updated and saved!</span>
                  </div>
                )}

                <form onSubmit={handleSaveSettings} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Brand Name
                      </label>
                      <input
                        type="text"
                        value={settingsForm.brandName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Brand Slogan
                      </label>
                      <input
                        type="text"
                        value={settingsForm.slogan}
                        onChange={(e) => setSettingsForm({ ...settingsForm, slogan: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        WhatsApp Number (Digits only for wa.me)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2348030000000"
                        value={settingsForm.whatsAppNumber}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsAppNumber: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        WhatsApp Display Label
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. +234 (0) 803 000 0000"
                        value={settingsForm.whatsAppDisplay}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsAppDisplay: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Phone Dial Number
                      </label>
                      <input
                        type="text"
                        value={settingsForm.phoneDial}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phoneDial: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Official Email Address
                      </label>
                      <input
                        type="email"
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                      Physical Atelier Address
                    </label>
                    <input
                      type="text"
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                      Studio Hours
                    </label>
                    <input
                      type="text"
                      value={settingsForm.studioHours}
                      onChange={(e) => setSettingsForm({ ...settingsForm, studioHours: e.target.value })}
                      className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="text"
                        value={settingsForm.socials.instagram}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            socials: { ...settingsForm.socials, instagram: e.target.value },
                          })
                        }
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Facebook URL
                      </label>
                      <input
                        type="text"
                        value={settingsForm.socials.facebook}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            socials: { ...settingsForm.socials, facebook: e.target.value },
                          })
                        }
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        TikTok URL
                      </label>
                      <input
                        type="text"
                        value={settingsForm.socials.tiktok}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            socials: { ...settingsForm.socials, tiktok: e.target.value },
                          })
                        }
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Formspree Endpoint URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://formspree.io/f/your-form-id"
                        value={settingsForm.formspreeEndpoint}
                        onChange={(e) => setSettingsForm({ ...settingsForm, formspreeEndpoint: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase text-stone-300 font-mono mb-1">
                        Admin Portal Passcode
                      </label>
                      <input
                        type="text"
                        value={settingsForm.adminPasscode}
                        onChange={(e) => setSettingsForm({ ...settingsForm, adminPasscode: e.target.value })}
                        className="w-full bg-[#181820] border border-[#2E2E3A] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] transition-colors"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Business Settings</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: Backend & Storage Integration Guide */}
            {activeTab === 'integration' && (
              <div className="flex-1 p-6 sm:p-8 overflow-y-auto max-w-4xl space-y-6">
                <div>
                  <h4 className="font-serif text-2xl font-medium text-white">Backend Storage & Email Integration</h4>
                  <p className="text-xs text-stone-400 mt-1">
                    Overview of your active Formspree email delivery and enquiry storage configuration.
                  </p>
                </div>

                <div className="p-5 bg-[#1A1A22] border border-[#2E2E3C] rounded-xl space-y-3">
                  <h5 className="font-medium text-[#DFB76C] text-sm">1. Active Formspree Email Delivery</h5>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    Customer enquiries submitted through the website form are posted directly as JSON to your configured Formspree endpoint:{' '}
                    <code className="text-[#C5A059] bg-black/40 px-1.5 py-0.5 rounded break-all">
                      {config.formspreeEndpoint || 'Not configured'}
                    </code>.
                    All 9 enquiry fields plus the generated reference number are delivered to your Formspree inbox email, with the customer&apos;s email set as Reply-To.
                  </p>
                </div>

                <div className="p-5 bg-[#1A1A22] border border-[#2E2E3C] rounded-xl space-y-3">
                  <h5 className="font-medium text-[#DFB76C] text-sm">2. Local Admin Portal Record Keeping</h5>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    Every submitted enquiry is also logged locally in browser storage (<code className="text-[#C5A059] bg-black/40 px-1 py-0.5 rounded">localStorage: lookunik_enquiries_database_v1</code>) with its reference number so you can track statuses, add notes, and export CSV records.
                  </p>
                </div>

                <div className="p-5 bg-[#1A1A22] border border-[#2E2E3C] rounded-xl space-y-3">
                  <h5 className="font-medium text-[#DFB76C] text-sm">3. Optional Cloud Database Upgrade (Firebase Firestore)</h5>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    If you ever want shared multi-device admin access beyond Formspree email alerts and local records:
                  </p>
                  <ol className="list-decimal list-inside text-xs text-stone-400 space-y-1.5 font-light">
                    <li>Create a Firebase Project at <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer" className="text-[#C5A059] underline">console.firebase.google.com</a>.</li>
                    <li>Provision a Firestore database in your preferred region.</li>
                    <li>Add the collection <code className="text-stone-200">enquiries</code> with document rules restricting read/write access to authenticated staff.</li>
                    <li>Extend <code className="text-stone-200">submitEnquiry</code> in <code className="text-stone-200">src/services/enquiryService.ts</code> to write to Firestore alongside Formspree.</li>
                  </ol>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
