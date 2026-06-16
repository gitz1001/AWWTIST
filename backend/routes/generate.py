from fastapi import APIRouter, HTTPException
from models.generation import GenerationRequest, GenerationResponse
from services.ai_service import generate_art

router = APIRouter()

@router.post("/generate", response_model=GenerationResponse)
async def create_generation(request: GenerationRequest):
    try:
        result = await generate_art(request.image, request.style_id)
        
        if result.get("status") == "error":
            raise HTTPException(status_code=500, detail=result.get("error"))
            
        return GenerationResponse(**result)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
