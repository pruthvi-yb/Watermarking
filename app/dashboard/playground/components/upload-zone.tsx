"use client";

import {
  FileAudio,
  FileImage,
  FileText,
  FileType,
  UploadCloud,
} from "lucide-react";
import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  acceptedType: string;
}

export function UploadZone({ onUpload, acceptedType }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload],
  );

  const acceptMap: Record<string, Record<string, string[]>> = {
    image: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
    audio: { "audio/*": [".mp3", ".wav", ".ogg"] },
    pdf: { "application/pdf": [".pdf"] },
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptMap[acceptedType],
    maxFiles: 1,
  });

  return (
    <div
      {...getRootProps()}
      className={`flex-1 flex flex-col items-center justify-center p-12 transition-colors cursor-pointer ${
        isDragActive ? "bg-primary/5" : "hover:bg-muted/50"
      }`}
    >
      <input {...getInputProps()} />
      <UploadCloud
        className={`h-16 w-16 mb-6 ${isDragActive ? "text-primary" : "text-muted-foreground"}`}
      />
      <h3 className="text-xl font-semibold mb-2">
        {isDragActive ? "Drop file here" : `Upload an ${acceptedType} file`}
      </h3>
      <p className="text-sm text-muted-foreground text-center">
        Drag and drop your file here, or click to browse.
        <br />
        Only {acceptedType} extensions are supported based on your selection.
      </p>

      <div className="mt-8 flex items-center justify-center opacity-50">
        {acceptedType === "image" && (
          <FileImage className="h-12 w-12 text-muted-foreground mb-4" />
        )}
        {acceptedType === "audio" && (
          <FileAudio className="h-12 w-12 text-muted-foreground mb-4" />
        )}
        {acceptedType === "pdf" && (
          <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        )}
        {acceptedType !== "image" &&
          acceptedType !== "audio" &&
          acceptedType !== "pdf" && (
            <FileType className="h-12 w-12 text-muted-foreground mb-4" />
          )}
      </div>
    </div>
  );
}
