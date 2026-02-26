import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const PYTHON_BACKEND = "http://127.0.0.1:8000/api/watermark";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    // Buffer the entire body so we don't hit Undici stream‐related "fetch failed"
    // errors that happen when Node.js tries to pipe a ReadableStream body.
    let bodyBuffer: ArrayBuffer;
    try {
      bodyBuffer = await req.arrayBuffer();
    } catch (e) {
      console.error("Failed to read request body:", e);
      return NextResponse.json(
        { error: "Failed to read the uploaded file. It may be too large." },
        { status: 413 },
      );
    }

    if (bodyBuffer.byteLength === 0) {
      return NextResponse.json(
        { error: "Empty request body — no file was uploaded." },
        { status: 400 },
      );
    }

    // Forward to Python backend with a 90‑second timeout.
    let backendResponse: Response;
    try {
      backendResponse = await fetch(PYTHON_BACKEND, {
        method: "POST",
        headers: {
          "content-type": contentType,
          "content-length": bodyBuffer.byteLength.toString(),
        },
        body: bodyBuffer,
        signal: AbortSignal.timeout(90_000),
      });
    } catch (fetchErr: unknown) {
      const fetchError = fetchErr as { name?: string; message?: string };
      // Distinguish between timeout and connection‐refused
      if (fetchError?.name === "TimeoutError") {
        console.error("Python backend timed out after 90 s");
        return NextResponse.json(
          {
            error:
              "Processing timed out. The file may be too large or the engine is busy.",
          },
          { status: 504 },
        );
      }
      console.error("Cannot reach Python backend:", fetchError?.message);
      return NextResponse.json(
        {
          error:
            "Cannot reach the processing engine. Make sure it is running on port 8000.",
        },
        { status: 502 },
      );
    }

    // Non‑2xx response from Python — forward the error message
    if (!backendResponse.ok) {
      let errStr = "Processing failed";
      try {
        const text = await backendResponse.text();
        const parsed = JSON.parse(text);
        if (parsed.error) errStr = parsed.error;
        else errStr = text;
      } catch (_) {}
      return NextResponse.json(
        { error: errStr },
        { status: backendResponse.status },
      );
    }

    const respContentType = backendResponse.headers.get("content-type") || "";

    // Decrypt → JSON response
    if (respContentType.includes("application/json")) {
      const data = await backendResponse.json();
      return NextResponse.json(data);
    }

    // Encrypt → binary (image/png or audio/wav)
    const buffer = await backendResponse.arrayBuffer();
    const watermarkKey = backendResponse.headers.get("X-Watermark-Key") || "";

    const headers = new Headers();
    headers.set("Content-Type", respContentType || "application/octet-stream");
    headers.set("Content-Length", buffer.byteLength.toString());
    if (watermarkKey) {
      headers.set("X-Watermark-Key", watermarkKey);
    }

    return new NextResponse(buffer, { status: 200, headers });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Watermark route unexpected error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
