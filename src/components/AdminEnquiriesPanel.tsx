import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { Download, ExternalLink, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  FIREBASE_CONSOLE_DB_URL,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

type EnquiryStatus = 'new' | 'contacted' | 'enrolled' | 'archived';

interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  track: 'individual' | 'corporate';
  notes?: string;
  status: EnquiryStatus;
  createdAt?: Timestamp | null;
}

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'contacted', 'enrolled', 'archived'];

export const AdminEnquiriesPanel: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isVerifiedAdmin = Boolean(
    user && user.email === ADMIN_EMAIL && user.emailVerified
  );

  useEffect(() => {
    if (!authReady || !isVerifiedAdmin) {
      setEnquiries([]);
      return;
    }

    setLoadingRecords(true);
    const q = query(
      collection(db, 'enquiries'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: EnquiryRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            phone: data.phone ? String(data.phone) : '',
            organization: data.organization ? String(data.organization) : '',
            track: data.track === 'corporate' ? 'corporate' : 'individual',
            notes: data.notes ? String(data.notes) : '',
            status: STATUS_OPTIONS.includes(data.status) ? data.status : 'new',
            createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          };
        });
        setEnquiries(items);
        setLoadingRecords(false);
      },
      (error) => {
        setLoadingRecords(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'enquiries');
        } catch (wrapped) {
          setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      }
    );

    return unsubscribe;
  }, [authReady, isVerifiedAdmin]);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to complete sign-in. Please try again.'
      );
    }
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    const path = `enquiries/${id}`;
    try {
      await updateDoc(doc(db, 'enquiries', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  const handleDelete = async (id: string) => {
    const path = `enquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setConfirmDeleteId(null);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  const filteredEnquiries = useMemo(() => {
    if (statusFilter === 'all') return enquiries;
    return enquiries.filter((item) => item.status === statusFilter);
  }, [enquiries, statusFilter]);

  const exportCsv = () => {
    const headers = [
      'ID',
      'Full Name',
      'Email',
      'Phone',
      'Organization',
      'Track',
      'Status',
      'Details',
      'Submitted At',
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((item) => [
      item.id,
      item.fullName,
      item.email,
      item.phone ?? '',
      item.organization ?? '',
      item.track,
      item.status,
      item.notes ?? '',
      item.createdAt ? item.createdAt.toDate().toISOString() : '',
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCell(String(cell))).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'onpath-enquiries.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-10 border border-[#DED7C8] bg-white p-6 sm:p-8 no-print">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEAE0] pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7D5E24]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Backend Enquiries Console</span>
          </div>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0E1726]">
            Submitted Enquiries &amp; Database Access
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={FIREBASE_CONSOLE_DB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#DED7C8] text-[#0E1726] hover:bg-[#F2EFE7] transition-colors whitespace-nowrap"
          >
            <span>Open Firebase Console</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#7D5E24]" aria-hidden="true" />
          </a>

          {user && (
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#DED7C8] text-[#4A5362] hover:text-[#0E1726] hover:bg-[#F2EFE7] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {!authReady ? (
        <p className="py-8 text-sm text-[#5B6472]">Checking authentication status...</p>
      ) : !user ? (
        <div className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm text-[#2D3644] leading-relaxed">
              Sign in with the administrator Google account (<span className="font-mono text-xs">{ADMIN_EMAIL}</span>)
              to view all submitted enquiries, update follow-up statuses, or export records to CSV.
            </p>
            {authError && (
              <p role="alert" className="mt-2 text-xs font-medium text-[#9A3412]">
                {authError}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleSignIn}
            className="px-5 py-2.5 text-xs font-semibold bg-[#0E1726] text-white hover:bg-[#1A273D] transition-colors whitespace-nowrap shrink-0"
          >
            Sign In as Admin
          </button>
        </div>
      ) : !isVerifiedAdmin ? (
        <div className="py-8">
          <p className="text-sm text-[#9A3412] font-medium">
            Signed in as {user.email ?? 'unknown account'}. Backend enquiry records are restricted to{' '}
            <span className="font-mono">{ADMIN_EMAIL}</span>.
          </p>
        </div>
      ) : (
        <div className="pt-6 space-y-6">
          {/* Controls & Summary */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE7] border border-[#DED7C8]">
              {(['all', ...STATUS_OPTIONS] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                    statusFilter === status
                      ? 'bg-[#0E1726] text-white'
                      : 'text-[#4A5362] hover:text-[#0E1726]'
                  }`}
                >
                  {status === 'all' ? `All (${enquiries.length})` : status}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={exportCsv}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#DED7C8] text-[#0E1726] hover:bg-[#F2EFE7] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#7D5E24]" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          </div>

          {loadingRecords ? (
            <p className="py-6 text-sm text-[#5B6472]">Loading enquiries from Firestore...</p>
          ) : filteredEnquiries.length === 0 ? (
            <div className="border border-[#EFEAE0] bg-[#FAF8F3] p-8 text-center">
              <p className="text-sm text-[#4A5362]">
                No enquiries recorded under this filter yet.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DFD3] border-t border-b border-[#E5DFD3]">
              {filteredEnquiries.map((item) => (
                <div key={item.id} className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="text-sm font-semibold text-[#0E1726]">{item.fullName}</div>
                    <div className="text-xs text-[#4A5362]">{item.email}</div>
                    {item.phone && (
                      <div className="font-mono text-xs text-[#7D5E24] tabular-nums">{item.phone}</div>
                    )}
                    {item.organization && (
                      <div className="text-xs text-[#5B6472]">{item.organization}</div>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6B7280] tabular-nums">
                      <span>{item.track === 'corporate' ? 'Corporate Team' : 'Individual Cohort'}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.createdAt
                          ? item.createdAt.toDate().toLocaleString()
                          : 'Just now'}
                      </span>
                    </div>
                    <p className="text-sm text-[#18202C] leading-relaxed">
                      {item.notes || 'No additional notes provided.'}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex items-center lg:justify-end gap-2">
                    <select
                      aria-label={`Status for ${item.fullName}`}
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value as EnquiryStatus)}
                      className="border border-[#D5CCBA] bg-[#FAF8F3] px-2.5 py-1.5 text-xs font-medium text-[#0E1726] capitalize focus:outline-none focus:border-[#0E1726]"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="px-2.5 py-1.5 text-xs font-medium bg-[#9A3412] text-white whitespace-nowrap"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 text-xs text-[#4A5362] hover:text-[#0E1726]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label={`Delete enquiry from ${item.fullName}`}
                        className="p-2 text-[#6B7280] hover:text-[#9A3412] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
