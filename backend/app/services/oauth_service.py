from app.config import settings


class OAuthService:
    # --- Google ---

    def google_auth_url(self) -> str:
        # TODO: Build the Google OAuth 2.0 authorization URL.
        # Required params: client_id, redirect_uri, scope (calendar + openid),
        # response_type=code, access_type=offline, prompt=consent
        raise NotImplementedError("Google OAuth not yet implemented")

    def google_callback(self, code: str) -> dict:
        # TODO: Exchange authorization code for tokens via POST to
        # https://oauth2.googleapis.com/token
        # TODO: Encrypt access_token and refresh_token via crypto.encrypt_token()
        # TODO: Upsert into connected_accounts (provider="google", user_id, encrypted tokens,
        # expires_at) using the Supabase service role client
        raise NotImplementedError("Google OAuth callback not yet implemented")

    # --- Microsoft ---

    def microsoft_auth_url(self) -> str:
        # TODO: Build the Microsoft OAuth 2.0 authorization URL.
        # Endpoint: https://login.microsoftonline.com/common/oauth2/v2.0/authorize
        # Required params: client_id, redirect_uri, scope (Calendars.Read offline_access),
        # response_type=code
        raise NotImplementedError("Microsoft OAuth not yet implemented")

    def microsoft_callback(self, code: str) -> dict:
        # TODO: Exchange authorization code for tokens via POST to
        # https://login.microsoftonline.com/common/oauth2/v2.0/token
        # TODO: Encrypt access_token and refresh_token via crypto.encrypt_token()
        # TODO: Upsert into connected_accounts (provider="microsoft", user_id, encrypted tokens)
        raise NotImplementedError("Microsoft OAuth callback not yet implemented")

    # --- Token refresh (called before calendar sync) ---

    def refresh_google_token(self, user_id: str) -> str:
        # TODO: Read encrypted refresh_token from connected_accounts
        # TODO: Decrypt via crypto.decrypt_token()
        # TODO: POST to https://oauth2.googleapis.com/token with grant_type=refresh_token
        # TODO: Encrypt and store new access_token + updated expires_at
        # TODO: Return new access_token (plaintext, in-memory only)
        raise NotImplementedError

    def refresh_microsoft_token(self, user_id: str) -> str:
        # TODO: Same flow as google, endpoint:
        # https://login.microsoftonline.com/common/oauth2/v2.0/token
        raise NotImplementedError
