import { getRegistrations, deleteRegistration, downloadRegistrationsCSV } from '@/api/registrations';
import { useMemo, useState, useEffect } from 'react';
import { siteConfig } from '@/config/site';
import { Registration } from '@/config/site';
import { decryptHex } from '@/utils/crypto';

function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const Admin = () => {
  const [ok, setOk] = useState(false);
  const [key, setKey] = useState('');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  useEffect(() => {
    if (ok) {
      loadRegistrations();
    }
  }, [ok]);

  async function loadRegistrations() {
    setLoading(true);
    try {
      const data = await getRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Failed to load registrations:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this registration?')) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      const result = await deleteRegistration(id);
      if (result.success) {
        // Remove from local state
        setRegistrations(prev => prev.filter(r => r.id !== id));
      } else {
        alert('Failed to delete registration: ' + result.error);
      }
    } catch (error) {
      alert('Failed to delete registration');
    } finally {
      setDeleteLoading(null);
    }
  }

  function handleDownloadCSV() {
    downloadRegistrationsCSV();
  }

  if (!ok) {
    return (
      <div className="min-h-screen grid place-items-center bg-background">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Decrypt the stored admin key and compare with entered password
            const decryptedAdminKey = decryptHex(siteConfig.adminKey);
            if (key === decryptedAdminKey) setOk(true);
          }}
          className="rounded-xl border border-border bg-card p-6 w-full max-w-sm"
        >
          <h1 className="font-decorative text-2xl mb-2">Admin Access</h1>
          <p className="text-sm text-muted-foreground mb-4">
            Enter the admin key to view registrations
          </p>
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Enter admin key"
            className="w-full rounded-md bg-background/70 border border-border px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-ring"
            type="password"
          />
          <button className="w-full rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground hover:opacity-95">
            Continue
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-decorative text-3xl mb-2">Registrations</h1>
            <p className="text-muted-foreground">
              Total registrations: {registrations.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={loadRegistrations}
              disabled={loading}
              className="rounded-md border border-border px-4 py-2 hover:bg-accent/30 disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={handleDownloadCSV}
              className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-95 font-semibold"
            >
              Download CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <p className="text-muted-foreground">Loading registrations...</p>
          </div>
        ) : (
          <div className="overflow-auto rounded-lg border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-card">
                <tr className="text-left">
                  <th className="p-3 border-b border-border font-semibold">ID</th>
                  <th className="p-3 border-b border-border font-semibold">Name</th>
                  <th className="p-3 border-b border-border font-semibold">Email</th>
                  <th className="p-3 border-b border-border font-semibold">Phone</th>
                  <th className="p-3 border-b border-border font-semibold">Enrollment #</th>
                  <th className="p-3 border-b border-border font-semibold">Department/Institute</th>
                  <th className="p-3 border-b border-border font-semibold">Comments</th>
                  <th className="p-3 border-b border-border font-semibold">Created</th>
                  <th className="p-3 border-b border-border font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((r) =>
                  <tr key={r.id} className="odd:bg-background even:bg-card/40">
                    <td className="p-3 border-b border-border font-mono text-xs">{r.id}</td>
                    <td className="p-3 border-b border-border">{r.fullName}</td>
                    <td className="p-3 border-b border-border">
                      <a href={`mailto:${r.email}`} className="text-primary hover:underline">
                        {r.email}
                      </a>
                    </td>
                    <td className="p-3 border-b border-border">
                      <a href={`tel:${r.phone}`} className="text-primary hover:underline">
                        {r.phone}
                      </a>
                    </td>
                    <td className="p-3 border-b border-border">{r.enrollmentNumber || '-'}</td>
                    <td className="p-3 border-b border-border">{r.organization || '-'}</td>
                    <td className="p-3 border-b border-border max-w-xs">
                      <div className="truncate" title={r.comments}>
                        {r.comments || '-'}
                      </div>
                    </td>
                    <td className="p-3 border-b border-border">
                      {new Date(r.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3 border-b border-border">
                      <button
                        onClick={() => handleDelete(r.id)}
                        disabled={deleteLoading === r.id}
                        className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {deleteLoading === r.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                )}
                {registrations.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-muted-foreground" colSpan={9}>
                      No registrations yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;