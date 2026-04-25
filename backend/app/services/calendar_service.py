# TODO: Implement calendar sync after OAuth is wired up.
# Flow:
#   1. Call OAuthService.refresh_google_token(user_id) / refresh_microsoft_token(user_id)
#   2. Fetch events from Google Calendar API / Microsoft Graph API using httpx
#   3. Upsert events into calendar_cache table in Supabase
#   4. Mirror frontend can read calendar_cache via Supabase Realtime


class CalendarService:
    def sync_google(self, user_id: str) -> list[dict]:
        raise NotImplementedError("Google Calendar sync not yet implemented")

    def sync_microsoft(self, user_id: str) -> list[dict]:
        raise NotImplementedError("Microsoft Calendar sync not yet implemented")
