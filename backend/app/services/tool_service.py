from typing import Any
from app.services.task_service import TaskService
from app.services.mirror_service import MirrorService

SUPPORTED_TOOLS = {"create_task", "list_tasks", "complete_task", "get_mirror_state"}


class ToolService:
    def __init__(self, user_id: str):
        self.user_id = user_id
        self.tasks = TaskService()
        self.mirrors = MirrorService()

    def run(self, tool_name: str, args: dict[str, Any]) -> Any:
        if tool_name not in SUPPORTED_TOOLS:
            return {"error": f"Unknown tool '{tool_name}'. Supported: {sorted(SUPPORTED_TOOLS)}"}

        if tool_name == "create_task":
            return self.tasks.create_task(
                user_id=self.user_id,
                title=args["title"],
                due_at=args.get("due_at"),
                priority=args.get("priority", "normal"),
            )

        if tool_name == "list_tasks":
            return self.tasks.list_tasks(user_id=self.user_id)

        if tool_name == "complete_task":
            return self.tasks.complete_task(
                user_id=self.user_id,
                task_id=args["task_id"],
            )

        if tool_name == "get_mirror_state":
            return self.mirrors.get_mirror_state(
                user_id=self.user_id,
                mirror_id=args["mirror_id"],
            )
