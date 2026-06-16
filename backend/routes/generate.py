from fastapi import APIRouter, HTTPException, Request
from models.generation import GenerationRequest, GenerationResponse
from services.ai_service import generate_art
from utils.rate_limit import limiter

router = APIRouter()

@router.post("/generate", response_model=GenerationResponse)
@limiter.limit("5/minute")
async def create_generation(request: Request, data: GenerationRequest):
    try:
        result = await generate_art(data.image, data.style_id)
        
        if result.get("status") == "error":
            raise HTTPException(status_code=500, detail=result.get("error"))
            
        return GenerationResponse(**result)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
