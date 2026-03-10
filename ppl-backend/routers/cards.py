from fastapi import APIRouter, HTTPException
from uuid import uuid4
from models import CardCreate, CardOut
from database import cards_db

router = APIRouter(prefix="/cards", tags=["cards"])

BASE_SHARE_URL = "https://pplai.co/card"
QR_API = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data="


@router.get("", response_model=list[CardOut])
async def list_cards():
    return list(cards_db.values())


@router.get("/{card_id}", response_model=CardOut)
async def get_card(card_id: str):
    card = cards_db.get(card_id)
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    return card


@router.post("", response_model=CardOut, status_code=201)
async def create_card(data: CardCreate):
    cid = f"card{uuid4().hex[:8]}"
    slug = data.name.lower().replace(" ", "-")
    share_url = f"{BASE_SHARE_URL}/{slug}"
    card = {
        "id": cid,
        "qr_url": f"{QR_API}{share_url}",
        "share_url": share_url,
        **data.model_dump(),
    }
    cards_db[cid] = card
    return card


@router.put("/{card_id}", response_model=CardOut)
async def update_card(card_id: str, data: CardCreate):
    if card_id not in cards_db:
        raise HTTPException(status_code=404, detail="Card not found")
    slug = data.name.lower().replace(" ", "-")
    share_url = f"{BASE_SHARE_URL}/{slug}"
    cards_db[card_id].update({
        **data.model_dump(),
        "qr_url": f"{QR_API}{share_url}",
        "share_url": share_url,
    })
    return cards_db[card_id]
