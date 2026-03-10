from typing import Optional
from fastapi import APIRouter, HTTPException
from models import FollowupApprove, FollowupOut
from database import followups_db

router = APIRouter(prefix="/followups", tags=["ai-followups"])


@router.get("", response_model=list[FollowupOut])
async def list_followups(status: Optional[str] = None):
    fups = list(followups_db.values())
    if status:
        fups = [f for f in fups if f["status"] == status]
    return fups


@router.post("/{followup_id}/approve", response_model=FollowupOut)
async def approve_followup(followup_id: str, body: Optional[FollowupApprove] = None):
    f = followups_db.get(followup_id)
    if not f:
        raise HTTPException(status_code=404, detail="Follow-up not found")
    f["status"] = "approved"
    if body and body.message:
        f["message_preview"] = body.message
    return f


@router.post("/{followup_id}/send", response_model=FollowupOut)
async def send_followup(followup_id: str):
    f = followups_db.get(followup_id)
    if not f:
        raise HTTPException(status_code=404, detail="Follow-up not found")
    f["status"] = "sent"
    return f


@router.post("/{followup_id}/dismiss", response_model=FollowupOut)
async def dismiss_followup(followup_id: str):
    f = followups_db.get(followup_id)
    if not f:
        raise HTTPException(status_code=404, detail="Follow-up not found")
    f["status"] = "dismissed"
    return f


@router.get("/contact/{contact_id}", response_model=list[FollowupOut])
async def followups_for_contact(contact_id: str):
    return [f for f in followups_db.values() if f["contact_id"] == contact_id]
