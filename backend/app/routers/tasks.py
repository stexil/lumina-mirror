from fastapi import APIRouter, Depends
from app.models.requests import CreateTaskRequest
from app.models.responses import TaskListResponse, TaskResponse, MessageResponse
from app.services.task_service import TaskService
from app.utils.security import get_current_user_id

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=TaskListResponse)
def list_tasks(user_id: str = Depends(get_current_user_id)):
    tasks = TaskService().list_tasks(user_id)
    return TaskListResponse(tasks=tasks)


@router.post("", response_model=TaskResponse, status_code=201)
def create_task(body: CreateTaskRequest, user_id: str = Depends(get_current_user_id)):
    task = TaskService().create_task(
        user_id=user_id,
        title=body.title,
        due_at=body.due_at,
        priority=body.priority,
    )
    return task


@router.patch("/{task_id}/complete", response_model=TaskResponse)
def complete_task(task_id: str, user_id: str = Depends(get_current_user_id)):
    task = TaskService().complete_task(user_id=user_id, task_id=task_id)
    return task
