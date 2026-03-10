from fastapi import APIRouter, HTTPException, status
from jose import jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta
from models import UserLogin, TokenOut, UserOut
from database import users_db

router = APIRouter(prefix="/auth", tags=["auth"])

SECRET_KEY = "ppl-ai-claude-secret-key-2025"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 h

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    to_encode["exp"] = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


@router.post("/login", response_model=TokenOut)
async def login(creds: UserLogin):
    user = next((u for u in users_db.values() if u["email"] == creds.email), None)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    # For demo: accept password "secret"
    if creds.password != "secret" and not pwd_context.verify(creds.password, user["password_hash"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    token = create_access_token({"sub": user["id"]})
    return TokenOut(
        access_token=token,
        user=UserOut(**{k: user[k] for k in UserOut.model_fields}),
    )


@router.get("/me", response_model=UserOut)
async def me():
    user = list(users_db.values())[0]
    return UserOut(**{k: user[k] for k in UserOut.model_fields})
