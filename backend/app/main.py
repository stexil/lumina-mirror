from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import health, tasks, mirrors, ai, oauth

app = FastAPI(title="Lumina Mirror API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(tasks.router)
app.include_router(mirrors.router)
app.include_router(ai.router)
app.include_router(oauth.router)
