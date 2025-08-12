export const siteConfig = {
  name: "Mission Veerangana",
  tagline: "Resist Injustice",
  // Encrypted admin key (hex) - original: mission@veerangana@2025
  adminKey: "000000000000002d1f16161b0e000a081d12295d5e5f5c",
  nav: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "story", label: "Story" },
    { id: "teach", label: "What We Teach" },
    { id: "details", label: "Event" },
    { id: "gallery", label: "Gallery" },
    { id: "register", label: "Register" },
  ],
  event: {
    title: "Mission Veerangana — Self-Defence Workshop",
    date: "13 September 2025",
    startTime: "12:00 PM",
    endTime: "06:00 PM",
    location: "Block-B Auditorium",
    city: "Gurugram",
    organizer: "Mission Veerangana, Amity University Haryana",
  },
};

export type Registration = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  enrollmentNumber?: string;
  organization?: string;
  comments?: string;
  createdAt: string; // ISO
};
