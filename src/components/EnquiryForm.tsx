import React, { useState } from 'react';
import { Check, Phone } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { WhatsAppButton } from './WhatsAppButton';

interface EnquiryState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  track: 'individual' | 'corporate';
  notes: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EnquiryForm: React.FC = () => {
  const [form, setForm] = useState<EnquiryState>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    track: 'individual',
    notes: '',
  });
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<EnquiryState | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const organization = form.organization.trim();
    const notes = form.notes.trim();

    if (!fullName || fullName.length > 120) {
      setError('Please enter your full name (up to 120 characters).');
      return;
    }
    if (!email || email.length > 160 || !EMAIL_PATTERN.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.length > 40) {
      setError('Phone number must be 40 characters or fewer.');
      return;
    }
    if (organization.length > 140) {
      setError('Organization or role must be 140 characters or fewer.');
      return;
    }
    if (notes.length > 1500) {
      setError('Enquiry details must be 1,500 characters or fewer.');
      return;
    }

    setError('');
    setSubmitting(true);

    const randomSuffix = Math.random().toString(36).slice(2, 8);
    const enquiryId = `enq_${Date.now()}_${randomSuffix}`;
    const docPath = `enquiries/${enquiryId}`;

    try {
      await setDoc(doc(db, 'enquiries', enquiryId), {
        fullName,
        email,
        phone,
        organization,
        track: form.track,
        notes,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setSubmittedRefId(enquiryId);
      setSubmittedSummary({
        fullName,
        email,
        phone,
        organization,
        track: form.track,
        notes,
      });
    } catch (err) {
      setSubmitting(false);
      try {
        handleFirestoreError(err, OperationType.CREATE, docPath);
      } catch {
        setError('Unable to save your enquiry right now. Please try again or contact us on WhatsApp.');
      }
      return;
    }

    setSubmitting(false);
  };

  if (submittedRefId && submittedSummary) {
    return (
      <div className="border border-[#DED7C8] bg-white p-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#EFEAE0] pb-4">
          <div className="flex items-center gap-2.5 text-[#0E1726]">
            <Check className="w-5 h-5 text-[#7D5E24]" aria-hidden="true" />
            <h4 className="font-serif text-xl font-semibold">Enquiry Saved</h4>
          </div>
          <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
            Ref: {submittedRefId}
          </span>
        </div>

        <p className="mt-4 text-sm text-[#4A5362] leading-relaxed">
          Thank you, <span className="font-semibold text-[#0E1726]">{submittedSummary.fullName}</span>. Your{' '}
          {submittedSummary.track === 'corporate' ? 'corporate training' : 'individual cohort'} enquiry has been
          recorded in our system. For immediate scheduling, call or WhatsApp OnPath Learning Solutions at{' '}
          <span className="font-mono font-medium text-[#0E1726] tabular-nums">050 128 8593</span>.
        </p>

        <dl className="mt-5 border-t border-b border-[#EFEAE0] divide-y divide-[#EFEAE0] text-xs">
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5B6472]">Email</dt>
            <dd className="font-medium text-[#0E1726]">{submittedSummary.email}</dd>
          </div>
          {submittedSummary.phone && (
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#5B6472]">Phone / WhatsApp</dt>
              <dd className="font-mono text-[#0E1726] tabular-nums">{submittedSummary.phone}</dd>
            </div>
          )}
          {submittedSummary.organization && (
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#5B6472]">Organization / Role</dt>
              <dd className="font-medium text-[#0E1726]">{submittedSummary.organization}</dd>
            </div>
          )}
          {submittedSummary.notes && (
            <div className="py-2.5 flex flex-col gap-1">
              <dt className="text-[#5B6472]">Enquiry Details</dt>
              <dd className="text-[#18202C] leading-relaxed">{submittedSummary.notes}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedRefId(null);
              setSubmittedSummary(null);
              setForm({
                fullName: '',
                email: '',
                phone: '',
                organization: '',
                track: 'individual',
                notes: '',
              });
            }}
            className="px-4 py-2 text-xs font-medium border border-[#0E1726] text-[#0E1726] hover:bg-[#0E1726] hover:text-white transition-colors whitespace-nowrap"
          >
            Submit Another Enquiry
          </button>
          <WhatsAppButton variant="outline" label="Chat on WhatsApp" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-[#DED7C8] bg-white p-6 sm:p-8 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-medium text-[#0E1726] mb-1.5">
            Full Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            maxLength={120}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g. Nadia Al-Mansoor"
            className="w-full border border-[#D5CCBA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0E1726] placeholder:text-[#8A929E] focus:outline-none focus:border-[#0E1726]"
            required
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-medium text-[#0E1726] mb-1.5">
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            maxLength={160}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full border border-[#D5CCBA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0E1726] placeholder:text-[#8A929E] focus:outline-none focus:border-[#0E1726]"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-medium text-[#0E1726] mb-1.5">
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            maxLength={40}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="e.g. +971 50 123 4567"
            className="w-full border border-[#D5CCBA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0E1726] placeholder:text-[#8A929E] focus:outline-none focus:border-[#0E1726]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-org" className="block text-xs font-medium text-[#0E1726] mb-1.5">
            Organization or Role (Optional)
          </label>
          <input
            id="enquiry-org"
            type="text"
            maxLength={140}
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            placeholder="Operations Lead / Company"
            className="w-full border border-[#D5CCBA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0E1726] placeholder:text-[#8A929E] focus:outline-none focus:border-[#0E1726]"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-[#0E1726] mb-1.5">Programme Track</span>
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#F2EFE7] border border-[#DFD8C8]">
          <button
            type="button"
            onClick={() => setForm({ ...form, track: 'individual' })}
            className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              form.track === 'individual'
                ? 'bg-[#0E1726] text-white'
                : 'text-[#4A5362] hover:text-[#0E1726]'
            }`}
          >
            Individual Cohort
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, track: 'corporate' })}
            className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              form.track === 'corporate'
                ? 'bg-[#0E1726] text-white'
                : 'text-[#4A5362] hover:text-[#0E1726]'
            }`}
          >
            Corporate Team
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-notes" className="block text-xs font-medium text-[#0E1726] mb-1.5">
          Enquiry Details &amp; Questions (Optional)
        </label>
        <textarea
          id="enquiry-notes"
          rows={3}
          maxLength={1500}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Mention your preferred cohort dates, team size, or specific modules of interest..."
          className="w-full border border-[#D5CCBA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0E1726] placeholder:text-[#8A929E] focus:outline-none focus:border-[#0E1726]"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#9A3412]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 text-xs font-semibold bg-[#0E1726] text-white hover:bg-[#1A273D] disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {submitting ? 'Submitting...' : 'Submit Enquiry'}
          </button>
          <WhatsAppButton variant="outline" label="WhatsApp Enquiry" />
        </div>

        <a
          href="tel:0501288593"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#0E1726] hover:text-[#7D5E24] transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#7D5E24]" aria-hidden="true" />
          <span className="font-mono tabular-nums">050 128 8593</span>
        </a>
      </div>
    </form>
  );
};
