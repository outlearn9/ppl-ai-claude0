from typing import Optional
from fastapi import APIRouter, HTTPException
from uuid import uuid4
from models import EventCreate, EventOut
from database import events_db

router = APIRouter(prefix="/events", tags=["events"])


@router.get("", response_model=list[EventOut])
async def list_events(status: Optional[str] = None):
    evs = list(events_db.values())
    if status:
        evs = [e for e in evs if e["status"] == status]
    return evs


@router.get("/{event_id}", response_model=EventOut)
async def get_event(event_id: str):
    ev = events_db.get(event_id)
    if not ev:
        raise HTTPException(status_code=404, detail="Event not found")
    return ev


@router.post("", response_model=EventOut, status_code=201)
async def create_event(data: EventCreate):
    eid = f"e{uuid4().hex[:8]}"
    ev = {"id": eid, "status": "upcoming", "contact_count": 0, **data.model_dump()}
    events_db[eid] = ev
    return ev


@router.put("/{event_id}", response_model=EventOut)
async def update_event(event_id: str, data: EventCreate):
    if event_id not in events_db:
        raise HTTPException(status_code=404, detail="Event not found")
    events_db[event_id].update(data.model_dump())
    return events_db[event_id]


@router.delete("/{event_id}", status_code=204)
async def delete_event(event_id: str):
    if event_id not in events_db:
        raise HTTPException(status_code=404, detail="Event not found")
    del events_db[event_id]
