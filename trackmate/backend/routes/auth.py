from fastapi import APIRouter
from pydantic import BaseModel, EmailStr

router = APIRouter(prefix="/api/auth", tags=["auth"])

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

@router.post("/login")
def login_user(req: LoginRequest):
    return {
        "status": "authenticated",
        "user": {
            "id": "usr-101",
            "name": "Amman Kumar D",
            "email": req.email,
            "college": "Computer Science & Engineering"
        },
        "token": "trackmate_jwt_mock_token_981247"
    }

@router.post("/google")
def google_auth(data: dict):
    return {
        "status": "authenticated",
        "user": {
            "id": "usr-101",
            "name": "Amman Kumar D",
            "email": "student@college.edu",
            "college": "Computer Science & Engineering"
        },
        "token": "trackmate_jwt_google_token_772189"
    }
