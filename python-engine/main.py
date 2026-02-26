import os
import io
import base64
import traceback
import uuid

from fastapi import FastAPI, UploadFile, Form, File, HTTPException
from fastapi.responses import Response, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from PIL import Image, ImageDraw, ImageFont, ImageOps
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
import numpy as np
import stepic
import fitz  # PyMuPDF

# Import custom mock/legacy functions
from fingerprintvalidation import FingerprintRecognition
from irisvalidation import IrisRecognition
from AUDIO import Encrypt as AudioEncrypt, Decrypt as AudioDecrypt

app = FastAPI(title="WatermarkAI Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

TEMP_DIR = "temp_processing"
os.makedirs(TEMP_DIR, exist_ok=True)

# Metadata key used to store the watermark payload inside files
METADATA_KEY = "WatermarkPayload"


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def safe_cleanup(*paths):
    """Delete every file that exists, silently."""
    for p in paths:
        if p and os.path.exists(p):
            try:
                os.remove(p)
            except Exception:
                pass


# ---------------------------------------------------------------------------
# IMAGE processing — returns same format as input
# ---------------------------------------------------------------------------

def _add_visible_watermark(img: Image.Image, watermark_text: str) -> Image.Image:
    """Add a semi-transparent text watermark centred on the image."""
    image = img.convert("RGBA")
    txt_overlay = Image.new("RGBA", image.size, (255, 255, 255, 0))
    draw = ImageDraw.Draw(txt_overlay)

    font_size = int(min(image.size) / 10)
    try:
        font = ImageFont.truetype("arial.ttf", font_size)
    except IOError:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), watermark_text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = (image.width - text_w) // 2
    y = (image.height - text_h) // 2

    draw.text((x + 2, y + 2), watermark_text, font=font, fill=(0, 0, 0, 128))
    composited = Image.alpha_composite(image, txt_overlay)
    return composited.convert("RGB")


def _encrypt_image(input_path: str, output_dir: str, uid: str,
                   watermark_text: str, key_b64: str, file_ext: str):
    """
    Watermark an image and return it in the SAME format the user uploaded.
    - PNG  → stepic stego + visible watermark, returns PNG
    - JPG/WEBP/etc → visible watermark only (lossy formats destroy stego),
      key is stored in EXIF/PNG-info metadata and returned in header.
    """
    original = Image.open(input_path)
    try:
        original = ImageOps.exif_transpose(original)
    except Exception:
        pass

    watermarked = _add_visible_watermark(original, watermark_text)

    ext_lower = file_ext.lower()
    out_path = os.path.join(output_dir, f"{uid}_out.{file_ext}")

    if ext_lower == "png":
        # Lossless → we can embed steganographic data via stepic
        encoded = stepic.encode(watermarked, key_b64.encode())
        encoded.save(out_path, format="PNG")
        return out_path, "image/png"
    else:
        # Lossy formats (jpg, jpeg, webp) → visible watermark only
        fmt_map = {
            "jpg": ("JPEG", "image/jpeg"),
            "jpeg": ("JPEG", "image/jpeg"),
            "webp": ("WEBP", "image/webp"),
        }
        pil_fmt, mime = fmt_map.get(ext_lower, ("PNG", "image/png"))
        watermarked.save(out_path, format=pil_fmt, quality=95)
        return out_path, mime


def _decrypt_image(input_path: str):
    try:
        img = Image.open(input_path)
    except Exception:
        return JSONResponse(
            {"error": "Cannot open file as an image. Upload the watermarked output file."},
            status_code=400,
        )
    try:
        decoded = stepic.decode(img)
    except Exception:
        decoded = "No steganographic watermark found (only PNG files embed hidden data)."
    return JSONResponse({"extracted_payload": decoded})


# ---------------------------------------------------------------------------
# PDF processing — returns a PDF with visible watermark on every page
# ---------------------------------------------------------------------------

def _encrypt_pdf(input_path: str, output_dir: str, uid: str,
                 watermark_text: str, key_b64: str):
    """
    Add a visible diagonal watermark to EVERY page of the PDF,
    store the key in PDF metadata, and return as PDF.
    """
    doc = None
    out_pdf = os.path.join(output_dir, f"{uid}_out.pdf")

    try:
        doc = fitz.open(input_path)
        if doc.page_count == 0:
            raise ValueError("PDF has no pages")

        for page in doc:
            rect = page.rect
            font_size = min(rect.width, rect.height) / 8

            # Use insert_text with rotate=0 (only 0/90/180/270 are valid),
            # and apply a diagonal look via a morph transformation matrix.
            import math
            angle = -45  # degrees
            center = fitz.Point(rect.width / 2, rect.height / 2)

            # Measure text to centre it
            font = fitz.Font("helv")
            text_width = font.text_length(watermark_text, fontsize=font_size)
            x = (rect.width - text_width) / 2
            y = rect.height / 2

            # Create rotation matrix around the page centre
            rot_mat = fitz.Matrix(math.cos(math.radians(angle)),
                                  math.sin(math.radians(angle)),
                                  -math.sin(math.radians(angle)),
                                  math.cos(math.radians(angle)),
                                  0, 0)

            page.insert_text(
                fitz.Point(x, y),
                watermark_text,
                fontsize=font_size,
                fontname="helv",
                color=(0.5, 0.5, 0.5),
                rotate=0,
                overlay=True,
                morph=(center, rot_mat),
            )

        # Store the encryption key in PDF metadata so we can extract it later
        metadata = doc.metadata or {}
        metadata["keywords"] = f"{METADATA_KEY}:{key_b64}"
        doc.set_metadata(metadata)

        doc.save(out_pdf, garbage=4, deflate=True)
    finally:
        if doc:
            doc.close()

    return out_pdf, "application/pdf"


def _decrypt_pdf(input_path: str):
    """Extract watermark payload from PDF metadata."""
    doc = None
    try:
        doc = fitz.open(input_path)
        metadata = doc.metadata or {}
        keywords = metadata.get("keywords", "")

        if keywords.startswith(f"{METADATA_KEY}:"):
            payload = keywords[len(f"{METADATA_KEY}:"):]
            return JSONResponse({"extracted_payload": payload})
        else:
            return JSONResponse({"extracted_payload": "No watermark metadata found in this PDF."})
    except Exception as e:
        return JSONResponse(
            {"error": f"Failed to read PDF: {e}"},
            status_code=400,
        )
    finally:
        if doc:
            doc.close()


# ---------------------------------------------------------------------------
# AUDIO processing — WAV in, WAV out
# ---------------------------------------------------------------------------

def _encrypt_audio(input_path: str, output_dir: str, uid: str,
                   key_b64: str, file_ext: str):
    if file_ext.lower() != "wav":
        return JSONResponse(
            {"error": "Audio watermarking only supports .wav files. Please convert to WAV first."},
            status_code=400,
        )

    out_wav = os.path.join(output_dir, f"{uid}_out.wav")
    AudioEncrypt(input_path, key_b64, out_wav)

    if not os.path.exists(out_wav) or os.path.getsize(out_wav) == 0:
        return JSONResponse(
            {"error": "Audio encryption failed — engine produced no output."},
            status_code=500,
        )

    return out_wav, "audio/wav"


def _decrypt_audio(input_path: str, file_ext: str):
    if file_ext.lower() != "wav":
        return JSONResponse(
            {"error": "Audio extraction only supports .wav files."},
            status_code=400,
        )
    try:
        decoded = AudioDecrypt(input_path)
    except Exception:
        decoded = "Could not decode"
    return JSONResponse({"extracted_payload": decoded})


# ---------------------------------------------------------------------------
# Main endpoint
# ---------------------------------------------------------------------------

@app.post("/api/watermark")
async def process_watermark(
    file: UploadFile = File(...),
    fileType: str = Form(...),
    jobType: str = Form(...),
    watermarkText: str = Form("CONFIDENTIAL"),
):
    file_ext = (file.filename or "file.bin").rsplit(".", 1)[-1]
    uid = str(uuid.uuid4())
    input_path = os.path.join(TEMP_DIR, f"{uid}_in.{file_ext}")

    try:
        # ---- Save uploaded file ----
        content = await file.read()
        if len(content) == 0:
            return JSONResponse({"error": "Uploaded file is empty."}, status_code=400)

        with open(input_path, "wb") as f:
            f.write(content)

        key_b64 = None

        # ================= ENCRYPT =================
        if jobType == "encrypt":
            key_bytes = get_random_bytes(16)
            key_b64 = base64.b64encode(key_bytes).decode()

            if fileType == "image":
                result = _encrypt_image(input_path, TEMP_DIR, uid,
                                        watermark_text=watermarkText,
                                        key_b64=key_b64, file_ext=file_ext)
            elif fileType == "pdf":
                result = _encrypt_pdf(input_path, TEMP_DIR, uid,
                                      watermark_text=watermarkText,
                                      key_b64=key_b64)
            elif fileType == "audio":
                result = _encrypt_audio(input_path, TEMP_DIR, uid,
                                        key_b64=key_b64, file_ext=file_ext)
            else:
                return JSONResponse({"error": f"Unknown file type: {fileType}"}, status_code=400)

            # If a helper returned a JSONResponse (error), pass it through
            if isinstance(result, JSONResponse):
                return result

            output_path, content_type = result

            with open(output_path, "rb") as f:
                processed_bytes = f.read()

            safe_cleanup(input_path, output_path)

            return Response(
                content=processed_bytes,
                media_type=content_type,
                headers={"X-Watermark-Key": str(key_b64)},
            )

        # ================= DECRYPT =================
        elif jobType == "decrypt":
            if fileType in ("image",):
                resp = _decrypt_image(input_path)
            elif fileType == "pdf":
                resp = _decrypt_pdf(input_path)
            elif fileType == "audio":
                resp = _decrypt_audio(input_path, file_ext)
            else:
                resp = JSONResponse({"error": f"Unknown file type: {fileType}"}, status_code=400)

            safe_cleanup(input_path)
            return resp

        else:
            return JSONResponse({"error": f"Unknown job type: {jobType}"}, status_code=400)

    except Exception as e:
        tb = traceback.format_exc()
        with open(os.path.join(TEMP_DIR, "debug.log"), "a") as logf:
            logf.write(f"Error processing ({fileType}/{jobType}): {e}\n{tb}\n")
        print(f"Error processing ({fileType}/{jobType}): {e}")
        safe_cleanup(input_path)
        return JSONResponse({"error": str(e)}, status_code=500)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
