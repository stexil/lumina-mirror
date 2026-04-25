from datetime import datetime, timezone
from typing import Optional
from fastapi import HTTPException
from app.db.supabase import get_supabase


class TaskService:
    def __init__(self):
        self.db = get_supabase()

    def list_tasks(self, user_id: str) -> list[dict]:
        result = (
            self.db.table("tasks")
            .select("*")
            .eq("user_id", user_id)
            .order("created_at", desc=True)
            .execute()
        )
        return result.data or []

    def create_task(
        self,
        user_id: str,
        title: str,
        due_at: Optional[datetime] = None,
        priority: str = "normal",
    ) -> dict:
        payload: dict = {
            "user_id": user_id,
            "title": title,
            "priority": priority,
            "completed": False,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        if due_at:
            payload["due_at"] = due_at.isoformat()

        result = self.db.table("tasks").insert(payload).execute()
        if not result.data:
            raise HTTPException(status_code=500, detail="Failed to create task")
        return result.data[0]

    def complete_task(self, user_id: str, task_id: str) -> dict:
        result = (
            self.db.table("tasks")
            .update({"completed": True})
            .eq("id", task_id)
            .eq("user_id", user_id)
            .execute()
        )
        if not result.data:
            raise HTTPException(status_code=404, detail="Task not found")
        return result.data[0]
