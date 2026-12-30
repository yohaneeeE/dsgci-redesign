// Shared free data layer (localStorage by default; ready for Supabase Free Tier later)
const DSGCI_KEYS = {
  projects: "dsgci_projects_v1",
  testimonials: "dsgci_testimonials_v1",
  visits: "dsgci_visits_v1",
  messages: "dsgci_messages_v1",
  adminAuth: "dsgci_admin_logged_in"
};

const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "Corporate Operations Portal",
    category: "Web Platform",
    details: "Streamlined internal reporting, document workflows, and project tracking for teams.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p2",
    title: "Infrastructure Modernization",
    category: "Engineering",
    details: "Upgraded core systems for faster turnaround, higher reliability, and lower running cost.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p3",
    title: "Client Services Hub",
    category: "Support",
    details: "Centralized client updates, project milestones, and review collection in one place.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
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
