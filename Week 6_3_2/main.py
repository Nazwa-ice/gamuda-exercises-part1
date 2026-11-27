from fastapi import FastAPI, Depends, Request, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional

# Sumple token storage (in production, use a database)
VALID_TOKENS={
    "user123":{"username":"john_doe", "role":"user"},
    "admin456":{"username":"admin_user", "role":"admin"},
}

#Security scheme
security = HTTPBearer()
app = FastAPI()

async def auth_dependency(request: Request, credentials:
HTTPAuthorizationCredentials= Depends(security)):
    """Basic authentication dependency"""
    token = credentials.credentials

    # Check if token exists in our Databse
    if token not in VALID_TOKENS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token",
            headers={"WWW-Authenticate":"Bearer"},
        )

    user_info = VALID_TOKENS[token]
    print(f"Auth middleware executed for user:{user_info['username']}")

    # Return user info instead of just authenticated
    return user_info

async def admin_dependency(request: Request, user_info: dict = Depends(auth_dependency)):
    """Admin_specific dependency that requires authentication first"""

    #check if user has admin role
    if user_info.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )

    print (f"Admin middleware executed for: {user_info['username']}")
    return user_info

@app.get("/public")
async def public_endpoint():
    return {"message":"Public endpoint - no auth required"}

@app.get("/protected")
async def protected_endpoint(user_info: dict = Depends(auth_dependency)):
    return {
        "message":"Protected endpoint",
        "user":user_info["username"],
        "role": user_info["role"]
        }

@app.get("/admin")
async def admin_endpoint(user_info: dict = Depends(admin_dependency)):
    return {
        "message":"Admin endpoint",
        "user":user_info["username"],
        "role": user_info["role"]
        }
