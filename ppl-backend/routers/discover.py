from typing import Optional
from fastapi import APIRouter
from models import DiscoverProfile, MatchOut
from database import contacts_db

router = APIRouter(prefix="/discover", tags=["discover"])

SAMPLE_MATCHES = [
    {"id": "m1", "name": "Karan Malhotra", "company": "AIVenture", "role": "Co-founder",
     "match_score": 96, "mutual_interests": ["AI/ML", "B2B SaaS", "Series A"],
     "event_name": "TechConf 2025"},
    {"id": "m2", "name": "Sofia Alvarez", "company": "NeuralPath", "role": "Head of Partnerships",
     "match_score": 89, "mutual_interests": ["Partnerships", "Enterprise", "CRM"],
     "event_name": "Startup Summit NYC"},
    {"id": "m3", "name": "Tanvir Ahmed", "company": "GrowFast", "role": "VP Sales",
     "match_score": 83, "mutual_interests": ["B2B", "Growth", "Sales Automation"],
     "event_name": "B2B Sales Meetup"},
    {"id": "m4", "name": "Amelia Brooks", "company": "TechBridge VC", "role": "Principal",
     "match_score": 78, "mutual_interests": ["VC", "Early Stage", "SaaS"],
     "event_name": "TechConf 2025"},
    {"id": "m5", "name": "Rajiv Menon", "company": "ScaleUp India", "role": "CEO",
     "match_score": 74, "mutual_interests": ["Distribution", "APAC", "Partnership"],
     "event_name": "Product Week Mumbai"},
]


@router.get("/matches", response_model=list[MatchOut])
async def get_matches(industry: Optional[str] = None, role: Optional[str] = None):
    matches = list(SAMPLE_MATCHES)
    if industry:
        matches = [m for m in matches if industry.lower() in " ".join(m["mutual_interests"]).lower()]
    if role:
        matches = [m for m in matches if role.lower() in m["role"].lower()]
    return matches


@router.post("/profile")
async def update_profile(profile: DiscoverProfile):
    # In production this would update the user's profile and re-run matching
    return {"status": "updated", "seeking": profile.seeking, "offering": profile.offering}
