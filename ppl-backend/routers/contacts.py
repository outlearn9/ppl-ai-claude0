from typing import Optional
from fastapi import APIRouter, HTTPException
from uuid import uuid4
from models import ContactCreate, ContactOut
from database import contacts_db, events_db

router = APIRouter(prefix="/contacts", tags=["contacts"])

AVATAR_COLORS = ["#7C3AED", "#DB2777", "#0891B2", "#D97706", "#059669", "#DC2626", "#9333EA"]


@router.get("", response_model=list[ContactOut])
async def list_contacts(event_id: Optional[str] = None, tag: Optional[str] = None, q: Optional[str] = None):
    cs = list(contacts_db.values())
    if event_id:
        cs = [c for c in cs if c["event_id"] == event_id]
    if tag:
        cs = [c for c in cs if tag in c["tags"]]
    if q:
        q_lower = q.lower()
        cs = [c for c in cs if q_lower in c["name"].lower() or q_lower in c["company"].lower()]
    return cs


@router.get("/{contact_id}", response_model=ContactOut)
async def get_contact(contact_id: str):
    c = contacts_db.get(contact_id)
    if not c:
        raise HTTPException(status_code=404, detail="Contact not found")
    return c


@router.post("", response_model=ContactOut, status_code=201)
async def create_contact(data: ContactCreate):
    cid = f"c{uuid4().hex[:8]}"
    color = AVATAR_COLORS[len(contacts_db) % len(AVATAR_COLORS)]
    c = {"id": cid, "last_interaction": "Just now", "match_score": None,
         "avatar_color": color, **data.model_dump()}
    contacts_db[cid] = c
    # Update event contact count
    if data.event_id and data.event_id in events_db:
        events_db[data.event_id]["contact_count"] += 1
    return c


@router.put("/{contact_id}", response_model=ContactOut)
async def update_contact(contact_id: str, data: ContactCreate):
    if contact_id not in contacts_db:
        raise HTTPException(status_code=404, detail="Contact not found")
    contacts_db[contact_id].update(data.model_dump())
    return contacts_db[contact_id]


@router.delete("/{contact_id}", status_code=204)
async def delete_contact(contact_id: str):
    if contact_id not in contacts_db:
        raise HTTPException(status_code=404, detail="Contact not found")
    del contacts_db[contact_id]


@router.post("/{contact_id}/notes", response_model=ContactOut)
async def add_note(contact_id: str, payload: dict):
    c = contacts_db.get(contact_id)
    if not c:
        raise HTTPException(status_code=404, detail="Contact not found")
    note = payload.get("note", "")
    if note:
        c["notes"].append(note)
    return c


@router.put("/{contact_id}/tags", response_model=ContactOut)
async def update_tags(contact_id: str, payload: dict):
    c = contacts_db.get(contact_id)
    if not c:
        raise HTTPException(status_code=404, detail="Contact not found")
    c["tags"] = payload.get("tags", c["tags"])
    return c
