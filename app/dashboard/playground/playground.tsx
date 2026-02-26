"use client";

import { Play, RotateCcw, Upload, ShieldCheck, Download } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";

import { CodeViewer } from "./components/code-viewer";
import { ComparisonView } from "./components/comparison-view";
import { PresetActions } from "./components/preset-actions";
import { PresetSave } from "./components/preset-save";
import { PresetSelector } from "./components/preset-selector";
import { PresetShare } from "./components/preset-share";
import { UploadZone } from "./components/upload-zone";
import { presets } from "./data/presets";

export default function PlaygroundPage() {
  const [fileType, setFileType] = useState("image");
  const [jobType, setJobType] = useState("encrypt");
  const [watermarkText, setWatermarkText] = useState("CONFIDENTIAL");
  const [strength, setStrength] = useState([56]);
  const [robustness, setRobustness] = useState([90]);

  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [extractedPayload, setExtractedPayload] = useState<string | null>(null);

  /** Save a record of this job to Supabase for the History page. */
  const saveJobToHistory = async (opts: {
    fileName: string;
    fileSize: number;
    status: "completed" | "failed";
    errorMsg?: string;
    extractedText?: string;
  }) => {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return; // not logged in — skip silently

      await supabase.from("watermark_jobs").insert({
        user_id: user.id,
        job_type: jobType,
        file_type: fileType,
        file_name: opts.fileName,
        file_size: opts.fileSize,
        status: opts.status,
        watermark_text:
          opts.status === "completed" && jobType === "decrypt"
            ? opts.extractedText || null
            : watermarkText,
        error_msg: opts.errorMsg || null,
      });
    } catch (e) {
      // History save is best-effort — don't block the user
      console.warn("Failed to save job to history:", e);
    }
  };

  const handleUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setIsProcessing(true);
    setProcessedUrl(null);
    setExtractedPayload(null);

    try {
      // Re-create a fresh Blob from the File to guarantee the body is
      // readable even when the same File object is submitted again (RE-RUN).
      const freshBlob = new Blob([await uploadedFile.arrayBuffer()], {
        type: uploadedFile.type,
      });

      const formData = new FormData();
      formData.append("file", freshBlob, uploadedFile.name);
      formData.append("fileType", fileType);
      formData.append("watermarkText", watermarkText);
      formData.append("jobType", jobType);
      formData.append("strength", strength[0].toString());
      formData.append("robustness", robustness[0].toString());

      let response: Response;
      try {
        response = await fetch("/api/watermark", {
          method: "POST",
          body: formData,
        });
      } catch (_networkErr) {
        throw new Error(
          "Network error — could not reach the server. Check your connection.",
        );
      }

      if (!response.ok) {
        let errMsg = `Server error (${response.status})`;
        try {
          const errData = await response.json();
          if (errData.error) errMsg = errData.error;
        } catch (_) {}
        throw new Error(errMsg);
      }

      if (jobType === "decrypt") {
        const data = await response.json();
        const payload = data.extracted_payload || "Could not retrieve payload";
        setExtractedPayload(payload);

        // Save successful decrypt job
        await saveJobToHistory({
          fileName: uploadedFile.name,
          fileSize: uploadedFile.size,
          status: "completed",
          extractedText: payload,
        });
      } else {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setProcessedUrl(url);

        // Save successful encrypt job
        await saveJobToHistory({
          fileName: uploadedFile.name,
          fileSize: uploadedFile.size,
          status: "completed",
        });
      }
    } catch (error: unknown) {
      console.error(error);
      const msg =
        error instanceof Error ? error.message : "Failed to process file";
      toast.error(msg);

      // Save failed job
      await saveJobToHistory({
        fileName: uploadedFile.name,
        fileSize: uploadedFile.size,
        status: "failed",
        errorMsg: msg,
      });

      if (jobType === "decrypt") {
        setExtractedPayload("Error during extraction.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setProcessedUrl(null);
    setExtractedPayload(null);
  };

  return (
    <div className="flex flex-1 flex-col pb-6">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b flex-wrap">
        <PresetSelector presets={presets} />
        <PresetSave />
        <div className="hidden gap-2 md:flex">
          <CodeViewer />
          <PresetShare />
        </div>
        <PresetActions />
      </div>

      <Tabs defaultValue="apply" className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col px-4 py-6">
          <div className="grid flex-1 items-stretch gap-6 md:grid-cols-[1fr_250px] xl:grid-cols-[1fr_300px]">
            {/* Right panel — controls */}
            <div className="hidden flex-col gap-6 sm:flex md:order-2">
              <div className="grid gap-3">
                <HoverCard openDelay={200}>
                  <HoverCardTrigger asChild>
                    <span className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Mode
                    </span>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-[320px] text-sm" side="left">
                    Choose to Apply (Encrypt) a watermark or Extract (Decrypt) a
                    watermark to verify provenance.
                  </HoverCardContent>
                </HoverCard>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger
                    value="apply"
                    onClick={() => setJobType("encrypt")}
                  >
                    <span className="sr-only">Apply</span>
                    Apply (Encrypt)
                  </TabsTrigger>
                  <TabsTrigger
                    value="extract"
                    onClick={() => setJobType("decrypt")}
                  >
                    <span className="sr-only">Extract</span>
                    Extract (Decrypt)
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="grid gap-3">
                <Label>File Type</Label>
                <Select value={fileType} onValueChange={setFileType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="image">Image</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="audio">Audio</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-3 mt-4">
                <Label>Watermark Payload</Label>
                <Textarea
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  placeholder="Enter the payload or identifier..."
                  className="resize-none h-24"
                />
              </div>

              <div className="grid gap-4 mt-6">
                <div className="flex items-center justify-between">
                  <HoverCard openDelay={200}>
                    <HoverCardTrigger asChild>
                      <Label className="cursor-help">Engine Strength</Label>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-[320px] text-sm" side="left">
                      Controls embedding opacity and visibility intensity.
                      Higher values make it more visible but robust.
                    </HoverCardContent>
                  </HoverCard>
                  <span className="w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm text-muted-foreground hover:border-border">
                    {(strength[0] / 100).toFixed(2)}
                  </span>
                </div>
                <Slider
                  value={strength}
                  onValueChange={setStrength}
                  min={0}
                  max={100}
                  step={1}
                />
                <p className="text-[13px] text-muted-foreground leading-snug">
                  Adjusts the visibility and opacity of the watermark overlay.
                </p>
              </div>

              <div className="grid gap-4 mt-6">
                <div className="flex items-center justify-between">
                  <HoverCard openDelay={200}>
                    <HoverCardTrigger asChild>
                      <Label className="cursor-help">
                        Robustness (Redundancy)
                      </Label>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-[320px] text-sm" side="left">
                      Controls error correction parity. Higher values increase
                      survivability against heavy compression.
                    </HoverCardContent>
                  </HoverCard>
                  <span className="w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm text-muted-foreground hover:border-border">
                    {(robustness[0] / 100).toFixed(2)}
                  </span>
                </div>
                <Slider
                  value={robustness}
                  onValueChange={setRobustness}
                  min={0}
                  max={100}
                  step={1}
                />
                <p className="text-[13px] text-muted-foreground leading-snug">
                  Increases error-correction to survive heavy compression and
                  cropping.
                </p>
              </div>
            </div>

            {/* Left panel — canvas */}
            <div className="flex flex-1 flex-col *:data-[slot=tab-content]:flex-1 md:order-1">
              <TabsContent
                value="apply"
                className="mt-0 border-0 p-0 flex flex-col h-full min-h-[500px]"
              >
                <div className="flex h-full flex-col gap-4">
                  <div className="flex-1 rounded-xl bg-muted/30 border border-dashed flex flex-col overflow-hidden h-full">
                    {!file ? (
                      <UploadZone
                        onUpload={handleUpload}
                        acceptedType={fileType}
                      />
                    ) : (
                      <div className="flex-1 overflow-auto flex flex-col">
                        <ComparisonView
                          originalFile={file}
                          processedUrl={processedUrl}
                          fileType={fileType}
                          isProcessing={isProcessing}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    {file && (
                      <Button
                        onClick={() => handleUpload(file)}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          "Processing..."
                        ) : (
                          <>
                            <Play className="mr-2 h-4 w-4" /> RE-RUN
                          </>
                        )}
                      </Button>
                    )}

                    {processedUrl && file && jobType === "encrypt" && (
                      <Button
                        variant="default"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => {
                          const a = document.createElement("a");
                          a.href = processedUrl;

                          // Keep the original extension — backend now returns same format
                          const ext = file.name.split(".").pop() || "bin";
                          a.download = `watermarked_${file.name.replace(/\.[^/.]+$/, "")}.${ext}`;
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                        }}
                      >
                        <Download className="mr-2 h-4 w-4" /> Download
                      </Button>
                    )}

                    {file ? (
                      <Button variant="secondary" onClick={handleReset}>
                        <RotateCcw className="mr-2 h-4 w-4" /> Reset
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        className="cursor-not-allowed opacity-50"
                      >
                        <RotateCcw className="mr-2 h-4 w-4" /> Reset
                      </Button>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent
                value="extract"
                className="mt-0 flex flex-col gap-4 border-0 p-0 h-full min-h-[500px]"
              >
                <div className="flex h-full flex-col gap-4">
                  <div className="flex-1 rounded-xl bg-muted/30 border border-dashed flex flex-col overflow-hidden h-full p-12 items-center justify-center text-center">
                    {!file ? (
                      <>
                        <h3 className="text-xl font-medium mb-2">
                          Extract Mode
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          Upload a suspected file to extract any existing
                          biometrically verified payload.
                        </p>
                        <UploadZone
                          onUpload={handleUpload}
                          acceptedType={fileType}
                        />
                      </>
                    ) : (
                      <div className="flex flex-col items-center max-w-md mx-auto w-full">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                          <ShieldCheck className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">
                          Analysis Complete
                        </h3>
                        <p className="text-muted-foreground mb-8">
                          The file has been scanned for encrypted payloads.
                        </p>

                        <div className="bg-background border rounded-lg p-6 w-full text-left shadow-sm mb-8">
                          <Label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                            Extracted Payload
                          </Label>
                          {isProcessing ? (
                            <div className="flex items-center space-x-2 text-sm justify-center py-4">
                              <span className="animate-pulse">
                                Decrypting and validating format...
                              </span>
                            </div>
                          ) : (
                            <div className="font-mono text-lg wrap-break-word text-center">
                              {extractedPayload ||
                                "No recognizable watermark found."}
                            </div>
                          )}
                        </div>

                        <Button
                          variant="outline"
                          onClick={handleReset}
                          className="w-full"
                        >
                          <RotateCcw className="mr-2 h-4 w-4" /> Scan Another
                          File
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
