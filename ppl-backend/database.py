"""In-memory store seeded with realistic demo data."""
from datetime import date

# ── Users ──────────────────────────────────────────────────────────────────────
users_db: dict = {
    "user1": {
        "id": "user1",
        "email": "paras@pplai.app",
        "password_hash": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW",  # "secret"
        "full_name": "Paras Gupta",
        "role": "Founder & CEO",
        "company": "PPL AI",
        "avatar_initials": "PG",
    }
}

# ── Events ─────────────────────────────────────────────────────────────────────
events_db: dict = {
    "e1": {
        "id": "e1", "name": "TechConf 2025", "date": "2025-03-15",
        "location": "San Francisco, CA",
        "description": "The premier tech conference for innovators and entrepreneurs.",
        "objectives": "Find ML/AI partners, meet potential investors, recruit senior engineers",
        "value_proposition": "AI-powered networking tools, product demos",
        "type": "Conference", "status": "upcoming", "contact_count": 24,
    },
    "e2": {
        "id": "e2", "name": "Startup Summit NYC", "date": "2025-02-28",
        "location": "New York, NY",
        "description": "Elite startup founders and VCs gathering to shape the next decade.",
        "objectives": "Raise Series A, find co-founder, connect with YC alumni",
        "value_proposition": "PPL AI platform for enterprise networking",
        "type": "Summit", "status": "active", "contact_count": 18,
    },
    "e3": {
        "id": "e3", "name": "Product Week Mumbai", "date": "2025-01-20",
        "location": "Mumbai, India",
        "description": "India's leading product management and design conference.",
        "objectives": "Hire product managers, explore India market expansion",
        "value_proposition": "Expanding to APAC, seeking distribution partners",
        "type": "Conference", "status": "past", "contact_count": 31,
    },
    "e4": {
        "id": "e4", "name": "B2B Sales Meetup", "date": "2025-04-05",
        "location": "London, UK",
        "description": "Exclusive B2B sales leaders roundtable.",
        "objectives": "CRM integration partnerships, enterprise sales strategy",
        "value_proposition": "AI-driven follow-up automation for B2B teams",
        "type": "Meetup", "status": "upcoming", "contact_count": 9,
    },
}

# ── Contacts ───────────────────────────────────────────────────────────────────
contacts_db: dict = {
    "c1": {
        "id": "c1", "name": "Aarav Mehta", "company": "DataSynth AI",
        "role": "CTO", "email": "aarav@datasynth.ai", "phone": "+91 98765 43210",
        "linkedin": "linkedin.com/in/aaravmehta", "website": "datasynth.ai",
        "tags": ["AI/ML", "Investor", "Technical"],
        "event_id": "e1", "event_name": "TechConf 2025",
        "notes": ["Interested in PPL's AI backend", "Follow up after product demo"],
        "bio": "Building next-gen data synthesis tools with LLMs.",
        "last_interaction": "2025-03-15", "match_score": 94, "avatar_color": "#7C3AED",
    },
    "c2": {
        "id": "c2", "name": "Priya Sharma", "company": "VentureX Capital",
        "role": "Managing Partner", "email": "priya@venturex.vc", "phone": "+1 415 555 0101",
        "linkedin": "linkedin.com/in/priyasharma", "website": "venturex.vc",
        "tags": ["Investor", "VC", "Series A"],
        "event_id": "e2", "event_name": "Startup Summit NYC",
        "notes": ["Looking at B2B SaaS", "Wants monthly metrics deck"],
        "bio": "Partner at VentureX, 20+ SaaS investments.",
        "last_interaction": "2025-02-28", "match_score": 88, "avatar_color": "#DB2777",
    },
    "c3": {
        "id": "c3", "name": "Rajan Nair", "company": "SalesForce Labs",
        "role": "Head of Partnerships", "email": "rajan@sflabs.io", "phone": "+91 99887 76655",
        "linkedin": "linkedin.com/in/rajannair", "website": "sflabs.io",
        "tags": ["CRM", "Partnerships", "Enterprise"],
        "event_id": "e4", "event_name": "B2B Sales Meetup",
        "notes": ["CRM integration opportunity", "Schedule technical call with their eng team"],
        "bio": "Building the future of enterprise sales automation.",
        "last_interaction": "2025-03-01", "match_score": 82, "avatar_color": "#0891B2",
    },
    "c4": {
        "id": "c4", "name": "Sneha Kapoor", "company": "DesignHub",
        "role": "Head of Product Design", "email": "sneha@designhub.co", "phone": "+91 77889 00112",
        "linkedin": "linkedin.com/in/snehakapoor", "website": "designhub.co",
        "tags": ["Design", "Product", "UX"],
        "event_id": "e3", "event_name": "Product Week Mumbai",
        "notes": ["Interested in UI/UX collaboration", "Open to consulting on PPL's design system"],
        "bio": "Product design lead at DesignHub, ex-Figma.",
        "last_interaction": "2025-01-20", "match_score": 76, "avatar_color": "#D97706",
    },
    "c5": {
        "id": "c5", "name": "Vikram Bose", "company": "HubGrow",
        "role": "CEO", "email": "vikram@hubgrow.in", "phone": "+91 88990 12233",
        "linkedin": "linkedin.com/in/vikrambose", "website": "hubgrow.in",
        "tags": ["SaaS", "CEO", "Distribution"],
        "event_id": "e2", "event_name": "Startup Summit NYC",
        "notes": ["Potential white-label distribution partner", "Loves the value prop"],
        "bio": "Growing HubGrow to 10M users in emerging markets.",
        "last_interaction": "2025-02-28", "match_score": 91, "avatar_color": "#059669",
    },
    "c6": {
        "id": "c6", "name": "Lisa Chen", "company": "OpenPath VC",
        "role": "Associate", "email": "lisa@openpath.vc", "phone": "+1 650 555 0202",
        "linkedin": "linkedin.com/in/lisachen", "website": "openpath.vc",
        "tags": ["VC", "Investor", "Early Stage"],
        "event_id": "e1", "event_name": "TechConf 2025",
        "notes": ["Covers enterprise SaaS portfolio", "Intro to GP possible"],
        "bio": "Early-stage investor focused on B2B infrastructure.",
        "last_interaction": "2025-03-15", "match_score": 79, "avatar_color": "#7C3AED",
    },
    "c7": {
        "id": "c7", "name": "Arjun Rao", "company": "CodeCraft",
        "role": "Senior Engineer", "email": "arjun@codecraft.dev", "phone": "+91 90001 23456",
        "linkedin": "linkedin.com/in/arjunrao", "website": "codecraft.dev",
        "tags": ["Engineering", "AI", "Backend"],
        "event_id": "e3", "event_name": "Product Week Mumbai",
        "notes": ["Exploring AI integrations", "Possible hire for backend role"],
        "bio": "Full-stack engineer passionate about AI tooling.",
        "last_interaction": "2025-01-21", "match_score": 68, "avatar_color": "#DC2626",
    },
    "c8": {
        "id": "c8", "name": "Meera Joshi", "company": "GrowthLab",
        "role": "Growth Marketer", "email": "meera@growthlab.co", "phone": "+91 81122 33445",
        "linkedin": "linkedin.com/in/meerajoshi", "website": "growthlab.co",
        "tags": ["Marketing", "Growth", "B2B"],
        "event_id": "e4", "event_name": "B2B Sales Meetup",
        "notes": ["GTM strategy discussion", "Wants to co-author a case study"],
        "bio": "Scaling B2B SaaS companies from 0 to 1M ARR.",
        "last_interaction": "2025-03-02", "match_score": 74, "avatar_color": "#9333EA",
    },
}

# ── Cards ──────────────────────────────────────────────────────────────────────
cards_db: dict = {
    "card1": {
        "id": "card1", "name": "Paras Gupta", "title": "Founder & CEO",
        "company": "PPL AI", "email": "paras@pplai.co", "phone": "+91 98765 00001",
        "linkedin": "linkedin.com/in/parasgupta", "website": "pplai.co",
        "bio": "Building the future of event networking with AI.",
        "template": "gradient-purple",
        "qr_url": "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://pplai.co/card/paras",
        "share_url": "https://pplai.co/card/paras",
    }
}

# ── AI Follow-ups ──────────────────────────────────────────────────────────────
followups_db: dict = {
    "f1": {
        "id": "f1", "contact_id": "c1", "contact_name": "Aarav Mehta",
        "contact_company": "DataSynth AI",
        "message_preview": "Hi Aarav, great connecting at TechConf! I'd love to walk you through our AI backend capabilities and explore a potential integration with DataSynth.",
        "suggested_timing": "Tomorrow, 10:00 AM", "action_type": "email",
        "status": "pending", "priority": "high",
    },
    "f2": {
        "id": "f2", "contact_id": "c2", "contact_name": "Priya Sharma",
        "contact_company": "VentureX Capital",
        "message_preview": "Hi Priya, following up from Startup Summit. Attaching our Series A deck and monthly metrics as you requested. Would love to find 30 mins to connect.",
        "suggested_timing": "In 2 days", "action_type": "linkedin",
        "status": "pending", "priority": "high",
    },
    "f3": {
        "id": "f3", "contact_id": "c5", "contact_name": "Vikram Bose",
        "contact_company": "HubGrow",
        "message_preview": "Hey Vikram! Loved our conversation about distribution. Want to explore a white-label partnership? Happy to jump on a quick call this week.",
        "suggested_timing": "This Friday", "action_type": "whatsapp",
        "status": "pending", "priority": "medium",
    },
    "f4": {
        "id": "f4", "contact_id": "c3", "contact_name": "Rajan Nair",
        "contact_company": "SalesForce Labs",
        "message_preview": "Hi Rajan, as discussed at the B2B meetup — let's schedule a technical call with your engineering team to discuss the CRM integration.",
        "suggested_timing": "Next Monday", "action_type": "call",
        "status": "approved", "priority": "medium",
    },
    "f5": {
        "id": "f5", "contact_id": "c4", "contact_name": "Sneha Kapoor",
        "contact_company": "DesignHub",
        "message_preview": "Hi Sneha, thank you for the insightful chat at Product Week! Would love to explore a design collaboration for PPL's next design system iteration.",
        "suggested_timing": "Last week", "action_type": "email",
        "status": "sent", "priority": "low",
    },
}

# ── Team ───────────────────────────────────────────────────────────────────────
team_db: dict = {
    "t1": {"id": "t1", "name": "Rohan Singh", "role": "Sales Lead", "email": "rohan@pplai.co", "leads": 8, "converted": 3, "last_active": "2 hours ago"},
    "t2": {"id": "t2", "name": "Ananya Patel", "role": "BD Manager", "email": "ananya@pplai.co", "leads": 12, "converted": 5, "last_active": "30 min ago"},
    "t3": {"id": "t3", "name": "Dev Kumar", "role": "Account Executive", "email": "dev@pplai.co", "leads": 6, "converted": 2, "last_active": "1 hour ago"},
    "t4": {"id": "t4", "name": "Nisha Verma", "role": "Sales Analyst", "email": "nisha@pplai.co", "leads": 10, "converted": 4, "last_active": "Just now"},
}

leads_db: dict = {
    "l1": {"id": "l1", "contact_name": "Aarav Mehta", "company": "DataSynth AI", "owner_id": "t2", "owner_name": "Ananya Patel", "status": "qualified", "last_followup": "2 days ago", "next_action": "Product demo call", "value": "₹18L"},
    "l2": {"id": "l2", "contact_name": "Rajan Nair", "company": "SalesForce Labs", "owner_id": "t1", "owner_name": "Rohan Singh", "status": "proposal", "last_followup": "1 day ago", "next_action": "Send integration proposal", "value": "₹45L"},
    "l3": {"id": "l3", "contact_name": "Vikram Bose", "company": "HubGrow", "owner_id": "t2", "owner_name": "Ananya Patel", "status": "contacted", "last_followup": "3 days ago", "next_action": "Partnership call", "value": "₹60L"},
    "l4": {"id": "l4", "contact_name": "Lisa Chen", "company": "OpenPath VC", "owner_id": "t3", "owner_name": "Dev Kumar", "status": "new", "last_followup": "Today", "next_action": "Send pitch deck", "value": "—"},
    "l5": {"id": "l5", "contact_name": "Meera Joshi", "company": "GrowthLab", "owner_id": "t4", "owner_name": "Nisha Verma", "status": "closed", "last_followup": "1 week ago", "next_action": "Onboarding call", "value": "₹8L"},
}

# ── Activity Feed ──────────────────────────────────────────────────────────────
activity_feed = [
    {"id": "a1", "type": "user", "text": "Added Aarav Mehta from TechConf 2025", "time": "2 hours ago"},
    {"id": "a2", "type": "check", "text": "AI follow-up approved for Priya Sharma", "time": "4 hours ago"},
    {"id": "a3", "type": "calendar", "text": "New event: B2B Sales Meetup added", "time": "Yesterday"},
    {"id": "a4", "type": "file", "text": "Exported 18 contacts from Startup Summit", "time": "Yesterday"},
    {"id": "a5", "type": "user", "text": "Vikram Bose scanned your QR card", "time": "2 days ago"},
]
