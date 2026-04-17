from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, UploadFile, File
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
import os
import logging
import bcrypt
import jwt
import uuid
import secrets
from datetime import datetime, timezone, timedelta
from pydantic import BaseModel, Field
from typing import List, Optional

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_ALGORITHM = "HS256"

def get_jwt_secret():
    return os.environ["JWT_SECRET"]

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))

def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": datetime.now(timezone.utc) + timedelta(hours=24), "type": "access"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

def create_refresh_token(user_id: str) -> str:
    payload = {"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "refresh"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def require_admin(request: Request) -> dict:
    user = await get_current_user(request)
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

# Models
class LoginRequest(BaseModel):
    email: str
    password: str

class BlogCreate(BaseModel):
    title: str
    subtitle: Optional[str] = ""
    content: str
    images: Optional[List[str]] = []
    url: Optional[str] = ""
    status: Optional[str] = "draft"

class BlogUpdate(BaseModel):
    title: Optional[str] = None
    subtitle: Optional[str] = None
    content: Optional[str] = None
    images: Optional[List[str]] = None
    url: Optional[str] = None
    status: Optional[str] = None

# App setup
app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Auth Routes ---
@api_router.post("/auth/login")
async def login(req: LoginRequest, response: Response):
    email = req.email.strip().lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user_id = str(user["_id"])
    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)

    response.set_cookie(key="access_token", value=access_token, httponly=True, secure=False, samesite="lax", max_age=86400, path="/")
    response.set_cookie(key="refresh_token", value=refresh_token, httponly=True, secure=False, samesite="lax", max_age=604800, path="/")

    return {
        "id": user_id,
        "email": user["email"],
        "name": user.get("name", ""),
        "role": user.get("role", "user"),
        "token": access_token,
    }

@api_router.get("/auth/me")
async def get_me(request: Request):
    user = await get_current_user(request)
    return user

@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out"}

# --- Blog Routes (Public) ---
@api_router.get("/blogs")
async def get_blogs(status: Optional[str] = None):
    query = {}
    if status:
        query["status"] = status
    else:
        query["status"] = "published"

    blogs = await db.blogs.find(query, {"_id": 0}).sort("created_at", -1).to_list(100)
    for blog in blogs:
        if isinstance(blog.get("created_at"), datetime):
            blog["created_at"] = blog["created_at"].isoformat()
        if isinstance(blog.get("updated_at"), datetime):
            blog["updated_at"] = blog["updated_at"].isoformat()
    return blogs

@api_router.get("/blogs/{blog_id}")
async def get_blog(blog_id: str):
    blog = await db.blogs.find_one({"id": blog_id}, {"_id": 0})
    if not blog:
        raise HTTPException(status_code=404, detail="Blog not found")
    if isinstance(blog.get("created_at"), datetime):
        blog["created_at"] = blog["created_at"].isoformat()
    if isinstance(blog.get("updated_at"), datetime):
        blog["updated_at"] = blog["updated_at"].isoformat()
    return blog

# --- Blog Routes (Admin) ---
@api_router.get("/admin/blogs")
async def admin_get_blogs(request: Request):
    await require_admin(request)
    blogs = await db.blogs.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for blog in blogs:
        if isinstance(blog.get("created_at"), datetime):
            blog["created_at"] = blog["created_at"].isoformat()
        if isinstance(blog.get("updated_at"), datetime):
            blog["updated_at"] = blog["updated_at"].isoformat()
    return blogs

@api_router.post("/admin/blogs")
async def create_blog(blog: BlogCreate, request: Request):
    user = await require_admin(request)
    now = datetime.now(timezone.utc)
    doc = {
        "id": str(uuid.uuid4()),
        "title": blog.title,
        "subtitle": blog.subtitle or "",
        "content": blog.content,
        "images": blog.images or [],
        "url": blog.url or "",
        "status": blog.status or "draft",
        "author_id": user["_id"],
        "author_name": user.get("name", "Admin"),
        "created_at": now.isoformat(),
        "updated_at": now.isoformat(),
    }
    await db.blogs.insert_one(doc)
    doc.pop("_id", None)
    return doc

@api_router.put("/admin/blogs/{blog_id}")
async def update_blog(blog_id: str, blog: BlogUpdate, request: Request):
    await require_admin(request)
    existing = await db.blogs.find_one({"id": blog_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Blog not found")

    update_data = {k: v for k, v in blog.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    await db.blogs.update_one({"id": blog_id}, {"$set": update_data})

    updated = await db.blogs.find_one({"id": blog_id}, {"_id": 0})
    if isinstance(updated.get("created_at"), datetime):
        updated["created_at"] = updated["created_at"].isoformat()
    if isinstance(updated.get("updated_at"), datetime):
        updated["updated_at"] = updated["updated_at"].isoformat()
    return updated

@api_router.delete("/admin/blogs/{blog_id}")
async def delete_blog(blog_id: str, request: Request):
    await require_admin(request)
    result = await db.blogs.delete_one({"id": blog_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blog not found")
    return {"message": "Blog deleted"}

# --- Health ---
@api_router.get("/")
async def root():
    return {"message": "Golden Gehna API"}

app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup
async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@example.com").strip().lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        hashed = hash_password(admin_password)
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hashed,
            "name": "Golden Gehna Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc),
        })
        logger.info(f"Admin user seeded: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info(f"Admin password updated: {admin_email}")

@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.blogs.create_index("id", unique=True)
    await db.blogs.create_index("status")
    await seed_admin()

    # Write test credentials
    creds_path = Path("/app/memory/test_credentials.md")
    creds_path.parent.mkdir(parents=True, exist_ok=True)
    creds_path.write_text(
        f"# Test Credentials\n\n"
        f"## Admin\n"
        f"- Email: {os.environ.get('ADMIN_EMAIL')}\n"
        f"- Password: {os.environ.get('ADMIN_PASSWORD')}\n"
        f"- Role: admin\n\n"
        f"## Endpoints\n"
        f"- Login: POST /api/auth/login\n"
        f"- Me: GET /api/auth/me\n"
        f"- Blogs (public): GET /api/blogs\n"
        f"- Admin Blogs: GET/POST /api/admin/blogs\n"
    )

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)
