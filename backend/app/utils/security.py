from fastapi import Header, HTTPException


# TODO: Replace with real Supabase JWT verification before production.
# The Supabase JWT should be verified using the project's JWT secret, and
# auth.uid() extracted from the `sub` claim. Pass the JWT in the
# Authorization: Bearer <token> header instead of X-User-ID.
def get_current_user_id(x_user_id: str = Header(...)) -> str:
    if not x_user_id:
        raise HTTPException(status_code=401, detail="X-User-ID header is required")
    return x_user_id
