"use client";

import { Loader2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

// Due to wavesurfer not working well with SSR, we import dynamically if needed,
// though we can use it inside a useEffect safely here.
import WaveSurfer from "wavesurfer.js";

interface ComparisonViewProps {
  originalFile: File;
  processedUrl: string | null;
  fileType: string;
  isProcessing: boolean;
}

export function ComparisonView({
  originalFile,
  processedUrl,
  fileType,
  isProcessing,
}: ComparisonViewProps) {
  const originalUrl = React.useMemo(
    () => URL.createObjectURL(originalFile),
    [originalFile],
  );

  if (isProcessing) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 bg-background/50 backdrop-blur-sm">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <h3 className="text-xl font-medium">Processing your {fileType}...</h3>
        <p className="text-muted-foreground mt-2">
          Applying watermark and generating fingerprint.
        </p>
      </div>
    );
  }

  if (fileType === "image") {
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b bg-muted/20">
          <span className="text-sm font-medium">Original File</span>
          <span className="text-sm font-medium text-primary">
            Fingerprinted File
          </span>
        </div>
        <div className="flex-1 p-4 bg-black/5 flex items-center justify-center overflow-hidden">
          {processedUrl ? (
            <ReactCompareSlider
              itemOne={
                <img
                  src={originalUrl}
                  alt="Original"
                  style={{
                    display: "block",
                    maxWidth: "100%",
                    maxHeight: "500px",
                    objectFit: "contain",
                    margin: "0 auto",
                  }}
                  className="bg-transparent"
                />
              }
              itemTwo={
                <img
                  src={processedUrl}
                  alt="Watermarked"
                  style={{
                    display: "block",
                    maxWidth: "100%",
                    maxHeight: "500px",
                    objectFit: "contain",
                    margin: "0 auto",
                  }}
                  className="bg-transparent"
                />
              }
              className="rounded-lg shadow-lg border relative w-max mx-auto max-w-full"
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={originalUrl}
                alt="Original"
                style={{
                  display: "block",
                  maxWidth: "100%",
                  maxHeight: "500px",
                  objectFit: "contain",
                  margin: "0 auto",
                }}
                className="rounded-lg shadow-lg border relative w-max mx-auto max-w-full"
              />
            </>
          )}
        </div>
      </div>
    );
  }

  if (fileType === "audio") {
    return (
      <div className="flex-1 flex flex-col p-6 space-y-8 overflow-y-auto">
        <AudioPlayer url={originalUrl} title="Original Audio" />
        {processedUrl && (
          <AudioPlayer url={processedUrl} title="Fingerprinted Audio" />
        )}
      </div>
    );
  }

  if (fileType === "pdf") {
    return (
      <div className="flex-1 flex flex-col xl:flex-row divide-y xl:divide-y-0 xl:divide-x">
        <div className="flex-1 flex flex-col min-h-[500px]">
          <div className="p-3 border-b bg-muted/20">
            <span className="text-sm font-medium">Original Document</span>
          </div>
          <iframe src={originalUrl} className="flex-1 w-full bg-background" />
        </div>

        {processedUrl && (
          <div className="flex-1 flex flex-col min-h-[500px]">
            <div className="p-3 border-b bg-muted/20">
              <span className="text-sm font-medium text-primary">
                Watermarked Document
              </span>
            </div>
            <iframe
              src={processedUrl}
              className="flex-1 w-full bg-background"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center">
      <p>Preview format not supported</p>
    </div>
  );
}

function AudioPlayer({ url, title }: { url: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    wavesurferRef.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#6b7280",
      progressColor: "#3b82f6",
      cursorColor: "#2563eb",
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      height: 80,
    });

    wavesurferRef.current.load(url);

    wavesurferRef.current.on("play", () => setIsPlaying(true));
    wavesurferRef.current.on("pause", () => setIsPlaying(false));

    return () => {
      wavesurferRef.current?.destroy();
    };
  }, [url]);

  return (
    <div className="bg-card border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-sm text-foreground">{title}</h4>
        <button
          onClick={() => wavesurferRef.current?.playPause()}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>
      <div ref={containerRef} className="w-full bg-muted/30 rounded-md" />
    </div>
  );
}
