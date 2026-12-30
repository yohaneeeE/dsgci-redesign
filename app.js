// Shared free data layer (localStorage by default; ready for Supabase Free Tier later)
const DSGCI_KEYS = {
  projects: "dsgci_projects_v1",
  testimonials: "dsgci_testimonials_v1",
  visits: "dsgci_visits_v1",
  messages: "dsgci_messages_v1",
  ownerPhoto: "dsgci_owner_photo_v1",
  adminAuth: "dsgci_admin_logged_in"
};

const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "Northgate Cyberzone / Column",
    category: "Buildings",
    details: "Client: SAEI-EEI Corp. · Location: Alabang, Muntinlupa City.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p2",
    title: "Manson Drug Guimba Branch",
    category: "Buildings",
    details: "Client: Manson Drug Corp. · Location: Guimba, Nueva Ecija.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p3",
    title: "Evangelical College",
    category: "Buildings",
    details: "Client: Hilario Escudero · Location: San Roque, Antipolo City.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80"
  }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: "t1",
    name: "Maria Santos",
    role: "Operations Director",
    rating: 5,
    quote: "Professional, responsive, and delivered right on schedule. Our team saves hours every week."
  },
  {
    id: "t2",
    name: "David Reyes",
    role: "Project Manager",
    rating: 5,
    quote: "Clear communication from start to finish and a clean result that our clients love."
  }
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProjects() { return loadJSON(DSGCI_KEYS.projects, DEFAULT_PROJECTS); }
function setProjects(list) { saveJSON(DSGCI_KEYS.projects, list); }

function getTestimonials() { return loadJSON(DSGCI_KEYS.testimonials, DEFAULT_TESTIMONIALS); }
function setTestimonials(list) { saveJSON(DSGCI_KEYS.testimonials, list); }

function getMessages() { return loadJSON(DSGCI_KEYS.messages, []); }
function addMessage(msg) {
  const list = getMessages();
  list.unshift({ ...msg, id: "m" + Date.now(), date: new Date().toLocaleDateString() });
  saveJSON(DSGCI_KEYS.messages, list);
}

function getVisits() {
  return Number(localStorage.getItem(DSGCI_KEYS.visits) || 124);
}
function recordVisit() {
  const next = getVisits() + 1;
  localStorage.setItem(DSGCI_KEYS.visits, String(next));
  return next;
}

function getOwnerPhoto() {
  return localStorage.getItem(DSGCI_KEYS.ownerPhoto) || "owner.jpg?v=2";
}
function setOwnerPhoto(dataUrl) {
  if (dataUrl) localStorage.setItem(DSGCI_KEYS.ownerPhoto, dataUrl);
  else localStorage.removeItem(DSGCI_KEYS.ownerPhoto);
}
