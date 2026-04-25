from typing import Any, Optional
from app.services.tool_service import ToolService


# TODO: Replace rule-based routing with OpenAI tool-calling when ready.
# Steps to upgrade:
#   1. Define tool schemas as OpenAI function definitions (create_task, list_tasks, etc.)
#   2. Send the user command + tool schemas to openai.chat.completions.create()
#   3. If the model returns a tool_call, dispatch it through ToolService.run()
#   4. Return the tool result back to the model for a final spoken response
#   5. Stream the response if latency is a concern


class AIService:
    def __init__(self, user_id: str):
        self.user_id = user_id
        self.tools = ToolService(user_id=user_id)

    def handle_command(self, command: str) -> dict[str, Any]:
        lower = command.lower()

        if any(kw in lower for kw in ("add task", "remind me", "create task")):
            title = self._extract_task_title(command)
            data = self.tools.run("create_task", {"title": title})
            return {
                "spoken_response": f"Done! I've added '{title}' to your task list.",
                "tool_used": "create_task",
                "data": data,
            }

        if any(kw in lower for kw in ("what are my tasks", "list tasks", "show tasks", "my tasks")):
            data = self.tools.run("list_tasks", {})
            count = len(data) if isinstance(data, list) else 0
            return {
                "spoken_response": f"You have {count} task{'s' if count != 1 else ''}.",
                "tool_used": "list_tasks",
                "data": data,
            }

        return {
            "spoken_response": "I didn't quite catch that. Try asking me to add a task or list your tasks.",
            "tool_used": None,
            "data": None,
        }

    def get_briefing(self) -> dict[str, Any]:
        tasks = self.tools.run("list_tasks", {})
        open_tasks = [t for t in tasks if not t.get("completed")] if isinstance(tasks, list) else []
        count = len(open_tasks)
        return {
            "spoken_response": (
                f"Good morning! You have {count} open task{'s' if count != 1 else ''} today."
            ),
            "tool_used": "list_tasks",
            "data": {"open_tasks": open_tasks},
        }

    def _extract_task_title(self, command: str) -> str:
        for prefix in ("add task ", "remind me to ", "remind me ", "create task "):
            idx = command.lower().find(prefix)
            if idx != -1:
                return command[idx + len(prefix):].strip().rstrip(".")
        return command.strip()
