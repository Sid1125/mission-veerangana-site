import { Registration } from "@/config/site";

const STORAGE_KEY = "veerangana_regs";

// Generate meaningful ID from name and timestamp
function generateMeaningfulId(fullName: string): string {
  const timestamp = new Date();
  const dateStr = timestamp.toISOString().split('T')[0].replace(/-/g, ''); // YYYYMMDD
  const timeStr = timestamp.toTimeString().split(' ')[0].replace(/:/g, ''); // HHMMSS
  
  // Extract initials and first part of name
  const nameParts = fullName.trim().split(/\s+/);
  const initials = nameParts.map(part => part.charAt(0).toUpperCase()).join('');
  const firstName = nameParts[0].toLowerCase().replace(/[^a-z]/g, '').substring(0, 6);
  
  // Format: MV-FIRSTNAME-INITIALS-YYYYMMDD-HHMMSS
  return `MV-${firstName}-${initials}-${dateStr}-${timeStr}`;
}

export function getRegistrations(): Registration[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Registration[]) : [];
  } catch {
    return [];
  }
}

export function addRegistration(item: Omit<Registration, "id" | "createdAt">) {
  const list = getRegistrations();
  const reg: Registration = {
    id: generateMeaningfulId(item.fullName),
    createdAt: new Date().toISOString(),
    ...item,
  };
  const next = [reg, ...list];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return reg;
}

export function clearRegistrations() {
  localStorage.removeItem(STORAGE_KEY);
}
