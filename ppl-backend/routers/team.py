from typing import Optional
from fastapi import APIRouter, HTTPException
from models import LeadUpdate, LeadOut, TeamMemberOut
from database import leads_db, team_db

router = APIRouter(prefix="/team", tags=["team"])


@router.get("/members", response_model=list[TeamMemberOut])
async def list_members():
    return list(team_db.values())


@router.get("/leads", response_model=list[LeadOut])
async def list_leads(status: Optional[str] = None, owner_id: Optional[str] = None):
    ls = list(leads_db.values())
    if status:
        ls = [l for l in ls if l["status"] == status]
    if owner_id:
        ls = [l for l in ls if l["owner_id"] == owner_id]
    return ls


@router.put("/leads/{lead_id}", response_model=LeadOut)
async def update_lead(lead_id: str, data: LeadUpdate):
    lead = leads_db.get(lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    update = data.model_dump(exclude_none=True)
    if "owner_id" in update:
        member = team_db.get(update["owner_id"])
        if member:
            update["owner_name"] = member["name"]
    lead.update(update)
    return lead


@router.get("/stats")
async def team_stats():
    return {
        "members": [
            {"name": m["name"], "leads": m["leads"], "converted": m["converted"]}
            for m in team_db.values()
        ],
        "total_leads": sum(m["leads"] for m in team_db.values()),
        "total_converted": sum(m["converted"] for m in team_db.values()),
    }
