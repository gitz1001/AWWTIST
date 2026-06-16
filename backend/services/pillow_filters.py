from PIL import Image, ImageEnhance, ImageOps, ImageFilter
import io

def apply_anime_filter(image: Image.Image) -> Image.Image:
    """Enhance colors and apply slight smoothing to simulate anime style."""
    img = image.convert("RGB")
    # Increase saturation
    enhancer = ImageEnhance.Color(img)
    img = enhancer.enhance(1.8)
    # Increase contrast
    enhancer = ImageEnhance.Contrast(img)
    img = enhancer.enhance(1.2)
    # Smooth slightly to simulate cel shading
    img = img.filter(ImageFilter.SMOOTH_MORE)
    return img

def apply_pixel_filter(image: Image.Image) -> Image.Image:
    """Downscale and upscale to simulate pixel art."""
    img = image.convert("RGB")
    original_size = img.size
    # Downscale
    pixel_size = (original_size[0] // 8, original_size[1] // 8)
    img = img.resize(pixel_size, Image.Resampling.NEAREST)
    # Upscale
    img = img.resize(original_size, Image.Resampling.NEAREST)
    # Increase saturation slightly
    enhancer = ImageEnhance.Color(img)
    return enhancer.enhance(1.5)

def apply_3d_render_filter(image: Image.Image) -> Image.Image:
    """Apply sharpening and contrast to simulate a 3D render."""
    img = image.convert("RGB")
    # Increase contrast
    enhancer = ImageEnhance.Contrast(img)
    img = enhancer.enhance(1.3)
    # Sharpen
    img = img.filter(ImageFilter.SHARPEN)
    # Slight color boost
    enhancer = ImageEnhance.Color(img)
    return enhancer.enhance(1.2)

def apply_cartoon_filter(image: Image.Image) -> Image.Image:
    """Simulate cartoon style using edge enhancement."""
    img = image.convert("RGB")
    # Smooth to remove noise
    img = img.filter(ImageFilter.SMOOTH_MORE)
    # Find edges
    edges = img.convert("L").filter(ImageFilter.FIND_EDGES)
    edges = ImageOps.invert(edges)
    # Apply threshold to edges for hard lines
    edges = edges.point(lambda p: 255 if p > 200 else 0)
    # Combine original with edges
    img = ImageEnhance.Color(img).enhance(1.5)
    img.paste(Image.new("RGB", img.size, (0, 0, 0)), mask=ImageOps.invert(edges))
    return img

def apply_mono_filter(image: Image.Image) -> Image.Image:
    """High contrast black and white."""
    img = image.convert("L")
    enhancer = ImageEnhance.Contrast(img)
    img = enhancer.enhance(2.0)
    return img.convert("RGB")

def apply_neon_filter(image: Image.Image) -> Image.Image:
    """Cyberpunk / neon colors (purple, teal)."""
    img = image.convert("RGB")
    # Create a color overlay (purple/teal tint)
    # Here we manipulate RGB channels
    r, g, b = img.split()
    # Boost Blue and Red (purple), drop Green
    r = r.point(lambda i: min(255, int(i * 1.5)))
    g = g.point(lambda i: int(i * 0.8))
    b = b.point(lambda i: min(255, int(i * 1.8)))
    img = Image.merge("RGB", (r, g, b))
    # Boost contrast
    return ImageEnhance.Contrast(img).enhance(1.4)

def apply_pastel_filter(image: Image.Image) -> Image.Image:
    """Soft pastel colors and low contrast."""
    img = image.convert("RGB")
    # Lower contrast
    enhancer = ImageEnhance.Contrast(img)
    img = enhancer.enhance(0.7)
    # Increase brightness
    enhancer = ImageEnhance.Brightness(img)
    img = enhancer.enhance(1.2)
    # Slight blur for softness
    img = img.filter(ImageFilter.GaussianBlur(1))
    return img

def process_image_with_pillow(base64_data: str, style_id: str) -> str:
    """Route the image to the appropriate Pillow filter."""
    import base64
    
    # Strip data URL header if present
    if "base64," in base64_data:
        base64_data = base64_data.split("base64,")[1]
        
    image_bytes = base64.b64decode(base64_data)
    img = Image.open(io.BytesIO(image_bytes))
    
    if style_id == "anime":
        result = apply_anime_filter(img)
    elif style_id == "pixel_art":
        result = apply_pixel_filter(img)
    elif style_id == "3d_render":
        result = apply_3d_render_filter(img)
    elif style_id == "cartoon":
        result = apply_cartoon_filter(img)
    elif style_id == "mono":
        result = apply_mono_filter(img)
    elif style_id == "neon":
        result = apply_neon_filter(img)
    elif style_id == "pastel":
        result = apply_pastel_filter(img)
    else:
        result = img # Default

    # Save to base64
    buffer = io.BytesIO()
    # We output PNG as per requirements ("WebP upload/PNG download")
    result.save(buffer, format="PNG")
    output_b64 = base64.b64encode(buffer.getvalue()).decode("utf-8")
    return f"data:image/png;base64,{output_b64}"
