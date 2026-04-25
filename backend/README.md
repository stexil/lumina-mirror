# Lumina Mirror — Backend

FastAPI service layer for the Lumina Mirror smart mirror. Handles AI commands, task management, mirror state, OAuth placeholders, and Supabase integration via the service role key.

---

## Setup

### 1. Create a virtual environment

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_ANON_KEY` | Public anon key (not used server-side but kept for reference) |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key — **never expose this to the frontend** |
| `TOKEN_ENCRYPTION_KEY` | Fernet key for encrypting OAuth tokens (see below) |
| `OPENAI_API_KEY` | OpenAI key for future AI tool-calling |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth app credentials |
| `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` | Microsoft OAuth app credentials |

#### Generating TOKEN_ENCRYPTION_KEY

```python
from cryptography.fernet import Fernet
print(Fernet.generate_key().decode())
```

Paste the output into `.env` as `TOKEN_ENCRYPTION_KEY=<value>`.

---

## Running the server

```bash
# from the backend/ directory, with .venv active
uvicorn app.main:app --reload --port 8000
```

Interactive API docs available at `http://localhost:8000/docs`.

---

## Authentication (V1 — local development)

All protected endpoints require an `X-User-ID` header containing the Supabase user UUID.

> **TODO (production):** Replace with Supabase JWT verification. Pass `Authorization: Bearer <supabase_jwt>` and extract `auth.uid()` from the `sub` claim in `app/utils/security.py`.

---

## Example requests

### Health check

```bash
curl http://localhost:8000/health
```

### Create a task

```bash
curl -X POST http://localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -H "X-User-ID: <your-user-uuid>" \
  -d '{"title": "Buy groceries", "priority": "normal"}'
```

### List tasks

```bash
curl http://localhost:8000/tasks \
  -H "X-User-ID: <your-user-uuid>"
```

### Complete a task

```bash
curl -X PATCH http://localhost:8000/tasks/<task-id>/complete \
  -H "X-User-ID: <your-user-uuid>"
```

### AI command

```bash
curl -X POST http://localhost:8000/ai/command \
  -H "Content-Type: application/json" \
  -H "X-User-ID: <your-user-uuid>" \
  -d '{"command": "Add task buy milk"}'
```

### AI briefing

```bash
curl -X POST http://localhost:8000/ai/briefing \
  -H "X-User-ID: <your-user-uuid>"
```

### Mirror heartbeat

```bash
curl -X POST http://localhost:8000/mirrors/<mirror-id>/heartbeat \
  -H "X-User-ID: <your-user-uuid>"
```

---

## Project structure

```
backend/
  app/
    main.py              # FastAPI app + middleware + router registration
    config.py            # pydantic-settings — reads .env
    db/
      supabase.py        # Supabase service role client (singleton)
    routers/
      health.py          # GET /health
      mirrors.py         # GET|POST /mirrors/{id}/...
      tasks.py           # GET|POST|PATCH /tasks/...
      oauth.py           # GET /oauth/{provider}/start|callback
      ai.py              # POST /ai/command|briefing
    services/
      mirror_service.py  # MirrorService
      task_service.py    # TaskService
      oauth_service.py   # OAuthService (placeholder)
      calendar_service.py# CalendarService (placeholder)
      ai_service.py      # AIService (rule-based, OpenAI-ready)
      tool_service.py    # ToolService — dispatches AI tool calls
    models/
      requests.py        # Pydantic request bodies
      responses.py       # Pydantic response shapes
    utils/
      crypto.py          # encrypt_token / decrypt_token (Fernet)
      security.py        # get_current_user_id (header auth for V1)
  requirements.txt
  .env.example
  README.md
```

---

## Data flow

```
Mirror frontend
  → POST /ai/command
  → AIService.handle_command()
  → ToolService.run(tool_name, args)
  → TaskService / MirrorService writes Supabase
  → Mirror UI updates via Supabase Realtime
```
