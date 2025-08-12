import { useState } from "react";
import { submitRegistration, downloadRegistrationsCSV } from "@/api/registrations";

export function RegistrationForm() {
  const [status, setStatus] = useState<string>("");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", enrollmentNumber: "", organization: "", comments: "" });

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    
    // Auto-remove +91 prefix from phone numbers
    if (name === 'phone') {
      let normalizedPhone = value.trim();
      // Remove +91 prefix if present (with or without space/dash)
      if (normalizedPhone.startsWith('+91')) {
        normalizedPhone = normalizedPhone.substring(3).trim();
        // Remove leading space or dash if present
        if (normalizedPhone.startsWith(' ') || normalizedPhone.startsWith('-')) {
          normalizedPhone = normalizedPhone.substring(1).trim();
        }
      }
      setForm((f) => ({ ...f, [name]: normalizedPhone }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  }

  function validate() {
    if (!form.fullName.trim()) return "Full name is required";
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email)) return "Valid email is required";
    if (!/^\\+?[0-9\\s-]{7,15}$/.test(form.phone)) return "Valid phone number is required";
    return "";
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus(err);
      return;
    }

    setStatus("Submitting registration...");
    
    try {
      // Normalize phone number before submitting
      let normalizedPhone = form.phone.trim();
      if (normalizedPhone.startsWith('+91')) {
        normalizedPhone = normalizedPhone.substring(3).trim();
        if (normalizedPhone.startsWith(' ') || normalizedPhone.startsWith('-')) {
          normalizedPhone = normalizedPhone.substring(1).trim();
        }
      }
      
      const result = await submitRegistration({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: normalizedPhone,
        enrollmentNumber: form.enrollmentNumber.trim() || undefined,
        organization: form.organization.trim() || undefined,
        comments: form.comments.trim() || undefined,
      });
      
      if (result.success) {
        setStatus("Thank you! Your registration has been saved successfully.");
        setForm({ fullName: "", email: "", phone: "", enrollmentNumber: "", organization: "", comments: "" });
      } else {
        setStatus(result.error || "Registration failed. Please try again.");
      }
    } catch (error) {
      setStatus("Network error. Please check your connection and try again.");
    }
  }

  const exportCSV = () => {
    downloadRegistrationsCSV();
  };
  
  return (
    <section id="register" className="container py-20 md:py-28">
      <h2 className="font-decorative text-3xl md:text-5xl mb-6 text-center">Register</h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
        Reserve your spot for the Mission Veerangana Self-Defence Workshop. All registrations are stored securely on our server.
      </p>
      <form onSubmit={onSubmit} className="max-w-2xl mx-auto grid gap-4 rounded-xl border border-border bg-card/60 p-6 shadow-[var(--shadow-elevate)]">
        <div>
          <label htmlFor="fullName" className="block text-sm mb-1">Full name *</label>
          <input id="fullName" name="fullName" value={form.fullName} onChange={onChange} required className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-sm mb-1">Email *</label>
            <input id="email" name="email" type="email" value={form.email} onChange={onChange} required className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm mb-1">Phone *</label>
            <input 
              id="phone" 
              name="phone" 
              value={form.phone} 
              onChange={onChange} 
              placeholder="10-digit mobile number (e.g., 9876543210)"
              required 
              className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" 
            />
            <p className="text-xs text-muted-foreground mt-1">+91 prefix will be automatically removed if entered</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enrollmentNumber" className="block text-sm mb-1">Enrollment Number</label>
            <input id="enrollmentNumber" name="enrollmentNumber" value={form.enrollmentNumber} onChange={onChange} placeholder="e.g., A50105223148" className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label htmlFor="organization" className="block text-sm mb-1">Organization / School</label>
            <input id="organization" name="organization" value={form.organization} onChange={onChange} placeholder="e.g., ASET College" className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
        <div>
          <label htmlFor="comments" className="block text-sm mb-1">Comments</label>
          <textarea id="comments" name="comments" value={form.comments} onChange={onChange} rows={4} className="w-full rounded-md bg-background/70 border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex items-center gap-4">
          <button type="submit" className="inline-flex items-center rounded-md bg-primary px-6 py-2 font-semibold text-primary-foreground hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background">Submit</button>
          <button type="button" onClick={exportCSV} className="inline-flex items-center rounded-md border border-border px-6 py-2 hover:bg-accent/30">Download CSV</button>
        </div>
        <div aria-live="polite" className="text-sm text-secondary mt-1">{status}</div>
        <p className="text-xs text-muted-foreground mt-2">
          Dev note: To send data to a backend later, POST the same payload to your API.
          {/* Example only: */}
          {/* fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }) */}
        </p>
      </form>
    </section>
  );
}