"""
AWWTIST API — AI-Powered Art Generator Backend
FastAPI entry point with CORS, routing, and health check.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

app = FastAPI(
    title="AWWTIST API",
    description="AI-Powered Art Generator — Transform photos into 7 art styles",
    version="1.0.0",
)

# ─── CORS Configuration ───────────────────────────────────────────
allowed_origins = os.environ.get(
    "ALLOWED_ORIGINS", "http://localhost:3000"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


# ─── Health Check ──────────────────────────────────────────────────
@app.get("/health")
async def health_check():
    """Health check endpoint for deployment monitoring."""
    return {
        "status": "ok",
        "version": "1.0.0",
        "service": "awwtist-api",
    }


# ─── Route Registration ───────────────────────────────────────────
# Routes will be registered here in Phase 3
# from routes.generate import router as generate_router
# app.include_router(generate_router)
