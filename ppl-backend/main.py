from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, events, contacts, cards, followups, team, discover
from database import activity_feed

app = FastAPI(
    title="PPL AI-Claude API",
    description="Event relationship companion app — Meet + Connect + Collaborate",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(events.router)
app.include_router(contacts.router)
app.include_router(cards.router)
app.include_router(followups.router)
app.include_router(team.router)
app.include_router(discover.router)


@app.get("/")
async def root():
    return {"status": "PPL AI-Claude API running", "docs": "/docs"}


@app.get("/activity")
async def get_activity():
    return activity_feed


@app.get("/dashboard/stats")
async def dashboard_stats():
    from database import events_db, contacts_db, followups_db, leads_db
    pending = [f for f in followups_db.values() if f["status"] == "pending"]
    upcoming = [e for e in events_db.values() if e["status"] in ("upcoming", "active")]
    return {
        "events_this_week": len(upcoming),
        "new_connections": len(contacts_db),
        "pending_followups": len(pending),
        "team_leads": len(leads_db),
    }
