from datetime import datetime, timezone
from typing import Any, Optional
from fastapi import HTTPException
from app.db.supabase import get_supabase


class MirrorService:
    def __init__(self):
        self.db = get_supabase()

    def get_mirror_state(self, user_id: str, mirror_id: str) -> dict:
        mirror = (
            self.db.table("mirrors")
            .select("*")
            .eq("id", mirror_id)
            .eq("user_id", user_id)
            .single()
            .execute()
        )
        if not mirror.data:
            raise HTTPException(status_code=404, detail="Mirror not found")

        settings_result = (
            self.db.table("mirror_settings")
            .select("*")
            .eq("mirror_id", mirror_id)
            .execute()
        )

        return {
            "mirror_id": mirror_id,
            "user_id": user_id,
            "last_heartbeat": mirror.data.get("last_heartbeat"),
            "settings": settings_result.data or [],
        }

    def heartbeat(self, user_id: str, mirror_id: str) -> dict:
        now = datetime.now(timezone.utc).isoformat()
        result = (
            self.db.table("mirrors")
            .update({"last_heartbeat": now})
            .eq("id", mirror_id)
            .eq("user_id", user_id)
            .execute()
        )
        if not result.data:
            raise HTTPException(status_code=404, detail="Mirror not found")
        return {"mirror_id": mirror_id, "received_at": now}

    def log_event(
        self,
        user_id: str,
        mirror_id: str,
        event_type: str,
        payload: Optional[dict[str, Any]] = None,
    ) -> dict:
        row = {
            "mirror_id": mirror_id,
            "user_id": user_id,
            "event_type": event_type,
            "payload": payload or {},
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        result = self.db.table("mirror_events").insert(row).execute()
        if not result.data:
            raise HTTPException(status_code=500, detail="Failed to log event")
        return result.data[0]
