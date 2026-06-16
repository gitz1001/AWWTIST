import requests
import base64
import json
import time

def test_generation():
    print("Testing Backend API...")
    
    # Read a sample image
    image_path = "frontend/public/style-previews/anime.jpg"
    with open(image_path, "rb") as f:
        img_bytes = f.read()
        
    b64_img = base64.b64encode(img_bytes).decode("utf-8")
    payload = {
        "image": f"data:image/jpeg;base64,{b64_img}",
        "style_id": "neon"
    }
    
    start = time.time()
    resp = requests.post("http://127.0.0.1:8000/api/generate", json=payload)
    end = time.time()
    
    if resp.status_code == 200:
        data = resp.json()
        print(f"Success! Time: {data['generation_time_ms']}ms")
        print(f"Model used: {data['model_used']}")
        
        # Save output to verify
        out_b64 = data["result_url"].split(",")[1]
        with open("test_output_neon.png", "wb") as f:
            f.write(base64.b64decode(out_b64))
        print("Saved to test_output_neon.png")
    else:
        print(f"Error {resp.status_code}: {resp.text}")

if __name__ == "__main__":
    test_generation()
