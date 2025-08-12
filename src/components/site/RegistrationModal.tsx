import { useState } from 'react';
import { Modal, ModalContent } from '@/components/ui/modal';
import { submitRegistration } from '@/api/registrations';

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RegistrationModal({ open, onOpenChange }: RegistrationModalProps) {
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    enrollmentNumber: '',
    organization: '',
    comments: ''
  });

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    if (!form.fullName.trim()) return 'Full name is required';
    
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      return 'Please enter a valid email address (e.g., name@example.com)';
    }
    
    const phoneTrimmed = form.phone.trim();
    if (!phoneTrimmed) return 'Phone number is required';
    if (!/^\+?[0-9\s-]{7,15}$/.test(phoneTrimmed)) {
      return 'Please enter a valid phone number (7-15 digits, spaces and dashes allowed)';
    }
    
    return '';
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus(err);
      return;
    }

    setLoading(true);
    setStatus('');

    try {
      const result = await submitRegistration({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        enrollmentNumber: form.enrollmentNumber.trim() || undefined,
        organization: form.organization.trim() || undefined,
        comments: form.comments.trim() || undefined,
      });

      if (result.success) {
        setStatus('Thank you! Your registration has been submitted successfully.');
        setForm({
          fullName: '',
          email: '',
          phone: '',
          enrollmentNumber: '',
          organization: '',
          comments: ''
        });
        setTimeout(() => {
          onOpenChange(false);
        }, 2000);
      } else {
        setStatus(result.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setStatus('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-decorative text-2xl md:text-3xl">Register</h2>
            <button
              onClick={() => onOpenChange(false)}
              className="text-muted-foreground hover:text-foreground text-2xl"
              aria-label="Close modal"
            >
              ×
            </button>
          </div>
          
          <p className="text-muted-foreground mb-6">
            Reserve your spot for the Mission Veerangana self-defence workshop.
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-1">
                Full name *
              </label>
              <input
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={onChange}
                required
                disabled={loading}
                className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  disabled={loading}
                  className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1">
                  Phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  required
                  disabled={loading}
                  className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enrollmentNumber" className="block text-sm font-medium mb-1">
                  Enrollment Number
                </label>
                <input
                  id="enrollmentNumber"
                  name="enrollmentNumber"
                  value={form.enrollmentNumber}
                  onChange={onChange}
                  disabled={loading}
                  className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="organization" className="block text-sm font-medium mb-1">
                  Department/Institute
                </label>
                <input
                  id="organization"
                  name="organization"
                  value={form.organization}
                  onChange={onChange}
                  disabled={loading}
                  className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label htmlFor="comments" className="block text-sm font-medium mb-1">
                Comments
              </label>
              <textarea
                id="comments"
                name="comments"
                value={form.comments}
                onChange={onChange}
                rows={3}
                disabled={loading}
                className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                disabled={loading}
                className="px-6 py-2 border border-border rounded-md hover:bg-accent/30 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-95 disabled:opacity-50 font-semibold"
              >
                {loading ? 'Submitting...' : 'Submit Registration'}
              </button>
            </div>

            {status && (
              <div
                className={
                  status.includes('Thank you') || status.includes('success')
                    ? 'text-green-400 text-sm mt-2'
                    : 'text-red-400 text-sm mt-2'
                }
                aria-live="polite"
              >
                {status}
              </div>
            )}
          </form>
        </div>
      </ModalContent>
    </Modal>
  );
}