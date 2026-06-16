import os
import time
import httpx
import base64
import random
import io
from .pillow_filters import process_image_with_pillow

# We use InstructPix2Pix as it is well suited for image-to-image transformations on the free tier
HF_MODEL_URL = "https://api-inference.huggingface.co/models/timbrooks/instruct-pix2pix"

STYLE_PROMPTS = {
    "anime": "turn it into anime style, studio ghibli, vibrant colors",
    "pixel_art": "turn it into 16 bit pixel art retro game",
    "3d_render": "turn it into a 3D octane render, highly detailed",
    "cartoon": "turn it into a comic book cartoon with bold outlines",
    "mono": "make it high contrast black and white ink drawing",
    "neon": "add cyberpunk neon lighting, purple and teal glow",
    "pastel": "make it soft pastel colors, watercolor dreamy"
}

async def generate_art(base64_image: str, style_id: str) -> dict:
    """
    Attempts to generate art using Hugging Face Inference API.
    Falls back to Pillow CPU filters if HF fails, times out, or no token is provided.
    """
    start_time = time.time()
    seed = random.randint(1, 999999999)
    
    hf_token = os.getenv("HF_TOKEN")
    
    # 1. Fallback immediately if no token
    if not hf_token or hf_token.strip() == "":
        return _fallback_to_pillow(base64_image, style_id, seed, start_time, "Pillow Filter (No HF Token)")

    # Extract base64 payload if it has data URL prefix
    clean_b64 = base64_image
    if "base64," in clean_b64:
        clean_b64 = clean_b64.split("base64,")[1]

    prompt = STYLE_PROMPTS.get(style_id, "enhance the image beautifully")
    
    headers = {
        "Authorization": f"Bearer {hf_token}"
    }
    
    payload = {
        "inputs": clean_b64,
        "parameters": {
            "prompt": prompt,
            "seed": seed,
            "num_inference_steps": 20,
            "image_guidance_scale": 1.5,
            "guidance_scale": 7.5
        }
    }

    try:
        # 2. Call Hugging Face API
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(HF_MODEL_URL, headers=headers, json=payload)
            
            # If Model is loading or rate limited, fallback immediately to provide a good UX
            if response.status_code != 200:
                reason = response.json().get("error", f"HTTP {response.status_code}")
                print(f"HF API Failed ({reason}). Falling back to Pillow...")
                return _fallback_to_pillow(base64_image, style_id, seed, start_time, f"Pillow Filter (HF Error: {response.status_code})")
            
            # Success! Read image bytes and encode to base64
            image_bytes = response.content
            output_b64 = base64.b64encode(image_bytes).decode("utf-8")
            result_url = f"data:image/png;base64,{output_b64}"
            
            end_time = time.time()
            return {
                "status": "success",
                "result_url": result_url,
                "seed_used": seed,
                "model_used": "instruct-pix2pix (HuggingFace)",
                "generation_time_ms": int((end_time - start_time) * 1000)
            }
            
    except httpx.ReadTimeout:
        print("HF API Timeout. Falling back to Pillow...")
        return _fallback_to_pillow(base64_image, style_id, seed, start_time, "Pillow Filter (HF Timeout)")
    except Exception as e:
        print(f"HF API Exception: {str(e)}. Falling back to Pillow...")
        return _fallback_to_pillow(base64_image, style_id, seed, start_time, f"Pillow Filter (HF Exception)")

def _fallback_to_pillow(base64_image: str, style_id: str, seed: int, start_time: float, reason: str) -> dict:
    """Executes the CPU-based fallback pipeline."""
    try:
        result_url = process_image_with_pillow(base64_image, style_id)
        end_time = time.time()
        
        return {
            "status": "success",
            "result_url": result_url,
            "seed_used": seed,
            "model_used": reason,
            "generation_time_ms": int((end_time - start_time) * 1000)
        }
    except Exception as e:
        return {
            "status": "error",
            "error": f"Failed to process image locally: {str(e)}"
        }
