
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import json
from pathlib import Path
from datetime import datetime, timezone

app = FastAPI(
    title="Aarohan AI Backend",
    description="AI Powered Career Development Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = Path(__file__).resolve().parent / "aarohan.db"

DEFAULT_STATE = {
    "version": 1,
    "profile": {
        "fullName": "",
        "educationLevel": "",
        "branch": "",
        "careerGoal": "",
        "interests": [],
        "learningStyle": "blended",
        "learningPace": "balanced",
        "skills": {},
        "updatedAt": None
    },
    "selectedCareerId": None,
    "comparisonCareerIds": [
        "fullstack-engineer",
        "ai-ml-engineer"
    ],
    "assessment": {
        "answers": {},
        "selfRatings": {},
        "submittedAt": None
    },
    "roadmapProgress": {
        "completedMilestones": {},
        "completedGoals": {},
        "projectStatuses": {},
        "projectNotes": {},
        "activityLog": []
    },
    "settings": {
        "weeklyTargetHours": 12,
        "compactMode": False,
        "reducedMotion": False,
        "showExplanations": True
    }
}


class StateData(BaseModel):
    state: dict


def get_connection():
    return sqlite3.connect(DB_PATH)


def initialize_database():
    with get_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS app_state (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                state_json TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
        """)


@app.on_event("startup")
def startup():
    initialize_database()


@app.get("/")
def home():
    return {
        "message": "Welcome to Aarohan AI!",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/api/state")
def get_state():
    with get_connection() as connection:
        row = connection.execute(
            "SELECT state_json FROM app_state WHERE id = 1"
        ).fetchone()

    if row is None:
        return DEFAULT_STATE

    return json.loads(row[0])


@app.put("/api/state")
def save_state(data: StateData):
    updated_at = datetime.now(timezone.utc).isoformat()

    with get_connection() as connection:
        connection.execute("""
            INSERT INTO app_state (id, state_json, updated_at)
            VALUES (1, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                state_json = excluded.state_json,
                updated_at = excluded.updated_at
        """, (json.dumps(data.state), updated_at))

    return {
        "message": "Data saved successfully",
        "updated_at": updated_at
    }


@app.delete("/api/state")
def reset_state():
    with get_connection() as connection:
        connection.execute(
            "DELETE FROM app_state WHERE id = 1"
        )

    return {"message": "Application data reset successfully"}
