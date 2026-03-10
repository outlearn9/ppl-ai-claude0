const BASE = "http://localhost:8000";

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

// ── Events ────────────────────────────────────────────────────────────────────
export const api = {
  // Dashboard
  getDashboardStats: () => req<Record<string, number>>("/dashboard/stats"),
  getActivity: () => req<ActivityItem[]>("/activity"),

  // Events
  getEvents: (status?: string) =>
    req<Event[]>(`/events${status ? `?status=${status}` : ""}`),
  getEvent: (id: string) => req<Event>(`/events/${id}`),
  createEvent: (data: Partial<Event>) =>
    req<Event>("/events", { method: "POST", body: JSON.stringify(data) }),
  deleteEvent: (id: string) =>
    req<void>(`/events/${id}`, { method: "DELETE" }),

  // Contacts
  getContacts: (params?: { event_id?: string; tag?: string; q?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return req<Contact[]>(`/contacts${qs ? `?${qs}` : ""}`);
  },
  getContact: (id: string) => req<Contact>(`/contacts/${id}`),
  createContact: (data: Partial<Contact>) =>
    req<Contact>("/contacts", { method: "POST", body: JSON.stringify(data) }),
  addNote: (id: string, note: string) =>
    req<Contact>(`/contacts/${id}/notes`, { method: "POST", body: JSON.stringify({ note }) }),
  updateTags: (id: string, tags: string[]) =>
    req<Contact>(`/contacts/${id}/tags`, { method: "PUT", body: JSON.stringify({ tags }) }),

  // Cards
  getCards: () => req<Card[]>("/cards"),
  getCard: (id: string) => req<Card>(`/cards/${id}`),
  createCard: (data: Partial<Card>) =>
    req<Card>("/cards", { method: "POST", body: JSON.stringify(data) }),
  updateCard: (id: string, data: Partial<Card>) =>
    req<Card>(`/cards/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  // AI Follow-ups
  getFollowups: (status?: string) =>
    req<Followup[]>(`/followups${status ? `?status=${status}` : ""}`),
  approveFollowup: (id: string, message?: string) =>
    req<Followup>(`/followups/${id}/approve`, { method: "POST", body: JSON.stringify({ message }) }),
  sendFollowup: (id: string) =>
    req<Followup>(`/followups/${id}/send`, { method: "POST" }),
  dismissFollowup: (id: string) =>
    req<Followup>(`/followups/${id}/dismiss`, { method: "POST" }),
  getContactFollowups: (contactId: string) =>
    req<Followup[]>(`/followups/contact/${contactId}`),

  // Team
  getTeamMembers: () => req<TeamMember[]>("/team/members"),
  getLeads: (params?: { status?: string; owner_id?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return req<Lead[]>(`/team/leads${qs ? `?${qs}` : ""}`);
  },
  updateLead: (id: string, data: Partial<Lead>) =>
    req<Lead>(`/team/leads/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  getTeamStats: () => req<TeamStats>("/team/stats"),

  // Discover
  getMatches: () => req<Match[]>("/discover/matches"),
  updateProfile: (seeking: string[], offering: string[]) =>
    req("/discover/profile", { method: "POST", body: JSON.stringify({ seeking, offering }) }),
};

// ── Types ─────────────────────────────────────────────────────────────────────
export interface ActivityItem { id: string; type: string; text: string; time: string }
export interface Event {
  id: string; name: string; date: string; location: string;
  description: string; objectives: string; value_proposition: string;
  type: string; status: string; contact_count: number;
}
export interface Contact {
  id: string; name: string; company: string; role: string;
  email: string; phone: string; linkedin: string; website: string;
  tags: string[]; event_id: string; event_name: string;
  notes: string[]; bio: string; last_interaction: string;
  match_score: number | null; avatar_color: string;
}
export interface Card {
  id: string; name: string; title: string; company: string;
  email: string; phone: string; linkedin: string; website: string;
  bio: string; template: string; qr_url: string; share_url: string;
}
export interface Followup {
  id: string; contact_id: string; contact_name: string; contact_company: string;
  message_preview: string; suggested_timing: string;
  action_type: "email" | "linkedin" | "call" | "whatsapp";
  status: "pending" | "approved" | "dismissed" | "sent"; priority: string;
}
export interface TeamMember { id: string; name: string; role: string; email: string; leads: number; converted: number; last_active: string }
export interface Lead { id: string; contact_name: string; company: string; owner_id: string; owner_name: string; status: string; last_followup: string; next_action: string; value: string }
export interface TeamStats { members: { name: string; leads: number; converted: number }[]; total_leads: number; total_converted: number }
export interface Match { id: string; name: string; company: string; role: string; match_score: number; mutual_interests: string[]; event_name: string }
