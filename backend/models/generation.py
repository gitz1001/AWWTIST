from pydantic import BaseModel, Field

class GenerationRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded WebP image string")
    style_id: str = Field(..., description="ID of the selected style (e.g. 'anime', 'pixel_art')")

class GenerationResponse(BaseModel):
    status: str = Field(..., description="'success' or 'error'")
    result_url: str = Field(None, description="Base64 encoded PNG image string")
    seed_used: int = Field(None, description="The seed used for generation")
    model_used: str = Field(None, description="The AI model or fallback filter used")
    generation_time_ms: int = Field(None, description="Time taken to generate in ms")
    error: str = Field(None, description="Error message if status is error")
