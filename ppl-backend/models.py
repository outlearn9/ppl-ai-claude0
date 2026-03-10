from pydantic import BaseModel, EmailStr
from typing import Optional, List
from enum import Enum


# ── Auth ──────────────────────────────────────────────────────────────────────
class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    company: str
    avatar_initials: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ── Events ────────────────────────────────────────────────────────────────────
class EventStatus(str, Enum):
    upcoming = "upcoming"
    active = "active"
    past = "past"

class EventCreate(BaseModel):
    name: str
    date: str
    location: str
    description: str
    objectives: str
    value_proposition: str = ""
    type: str = "Conference"

class EventOut(EventCreate):
    id: str
    status: EventStatus
    contact_count: int


# ── Contacts ──────────────────────────────────────────────────────────────────
class ContactCreate(BaseModel):
    name: str
    company: str
    role: str
    email: str
    phone: str = ""
    linkedin: str = ""
    website: str = ""
    tags: List[str] = []
    event_id: str = ""
    event_name: str = ""
    notes: List[str] = []
    bio: str = ""

class ContactOut(ContactCreate):
    id: str
    last_interaction: str
    match_score: Optional[int] = None
    avatar_color: str = "#7C3AED"


# ── Digital Cards ─────────────────────────────────────────────────────────────
class CardCreate(BaseModel):
    name: str
    title: str
    company: str
    email: str
    phone: str = ""
    linkedin: str = ""
    website: str = ""
    bio: str = ""
    template: str = "gradient-purple"

class CardOut(CardCreate):
    id: str
    qr_url: str
    share_url: str


# ── AI Follow-ups ─────────────────────────────────────────────────────────────
class ActionType(str, Enum):
    email = "email"
    linkedin = "linkedin"
    call = "call"
    whatsapp = "whatsapp"

class FollowupStatus(str, Enum):
    pending = "pending"
    approved = "approved"
    dismissed = "dismissed"
    sent = "sent"

class FollowupApprove(BaseModel):
    message: Optional[str] = None

class FollowupOut(BaseModel):
    id: str
    contact_id: str
    contact_name: str
    contact_company: str
    message_preview: str
    suggested_timing: str
    action_type: ActionType
    status: FollowupStatus
    priority: str


# ── Team ──────────────────────────────────────────────────────────────────────
class LeadStatus(str, Enum):
    new = "new"
    contacted = "contacted"
    qualified = "qualified"
    proposal = "proposal"
    closed = "closed"

class LeadUpdate(BaseModel):
    status: Optional[LeadStatus] = None
    owner_id: Optional[str] = None
    next_action: Optional[str] = None

class LeadOut(BaseModel):
    id: str
    contact_name: str
    company: str
    owner_id: str
    owner_name: str
    status: LeadStatus
    last_followup: str
    next_action: str
    value: str

class TeamMemberOut(BaseModel):
    id: str
    name: str
    role: str
    email: str
    leads: int
    converted: int
    last_active: str


# ── Discovery ─────────────────────────────────────────────────────────────────
class DiscoverProfile(BaseModel):
    seeking: List[str]
    offering: List[str]

class MatchOut(BaseModel):
    id: str
    name: str
    company: str
    role: str
    match_score: int
    mutual_interests: List[str]
    event_name: str
