import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { createClient } from "@/lib/supabase/server";
import {
  FileImage,
  FileText,
  FileAudio,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  Clock,
  Inbox,
} from "lucide-react";

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let jobs: {
    id: string;
    job_type: string;
    file_type: string;
    file_name: string;
    file_size: number | null;
    status: string;
    watermark_text: string | null;
    error_msg: string | null;
    created_at: string | null;
  }[] = [];

  if (user) {
    const { data } = await supabase
      .from("watermark_jobs")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);
    if (data) {
      jobs = data;
    }
  }

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const fileTypeIcon = (ft: string) => {
    switch (ft) {
      case "image":
        return <FileImage className="h-4 w-4 text-blue-500" />;
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "audio":
        return <FileAudio className="h-4 w-4 text-purple-500" />;
      default:
        return null;
    }
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500 border border-green-500/20">
            <CheckCircle2 className="h-3 w-3" />
            Completed
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-500 border border-red-500/20">
            <XCircle className="h-3 w-3" />
            Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
            <Clock className="h-3 w-3" />
            {status}
          </span>
        );
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Job History</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <div className="flex flex-1 flex-col overflow-auto p-4 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Processing History</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {jobs.length === 0
                  ? "No jobs yet — head to the Playground to get started."
                  : `${jobs.length} job${jobs.length === 1 ? "" : "s"} total`}
              </p>
            </div>
          </div>

          {jobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 py-24 text-center">
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Inbox className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-1">No history yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Every file you encrypt or decrypt in the Playground will show up
                here so you can track your work.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border overflow-hidden">
              <div className="w-full overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b bg-muted/30 text-left">
                    <tr>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground">
                        Job
                      </th>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground">
                        File
                      </th>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground">
                        Size
                      </th>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground">
                        Payload / Error
                      </th>
                      <th className="h-11 px-4 align-middle font-medium text-muted-foreground text-right">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr
                        key={job.id}
                        className="border-b last:border-0 transition-colors hover:bg-muted/30"
                      >
                        {/* Job type */}
                        <td className="p-4 align-middle">
                          <div className="flex items-center gap-2">
                            {job.job_type === "encrypt" ? (
                              <Lock className="h-4 w-4 text-emerald-500" />
                            ) : (
                              <Unlock className="h-4 w-4 text-amber-500" />
                            )}
                            <span className="capitalize font-medium">
                              {job.job_type}
                            </span>
                          </div>
                        </td>

                        {/* File name + type icon */}
                        <td className="p-4 align-middle">
                          <div className="flex items-center gap-2 max-w-[220px]">
                            {fileTypeIcon(job.file_type)}
                            <span className="truncate" title={job.file_name}>
                              {job.file_name}
                            </span>
                          </div>
                        </td>

                        {/* File size */}
                        <td className="p-4 align-middle text-muted-foreground">
                          {formatFileSize(job.file_size)}
                        </td>

                        {/* Status badge */}
                        <td className="p-4 align-middle">
                          {statusBadge(job.status)}
                        </td>

                        {/* Watermark text or error */}
                        <td className="p-4 align-middle max-w-[240px]">
                          {job.status === "failed" ? (
                            <span
                              className="text-red-400 text-xs truncate block"
                              title={job.error_msg || ""}
                            >
                              {job.error_msg || "Unknown error"}
                            </span>
                          ) : job.job_type === "decrypt" ? (
                            <code
                              className="text-xs bg-muted px-2 py-1 rounded font-mono truncate block"
                              title={job.watermark_text || ""}
                            >
                              {job.watermark_text || "—"}
                            </code>
                          ) : (
                            <span
                              className="text-muted-foreground text-xs truncate block"
                              title={job.watermark_text || ""}
                            >
                              {job.watermark_text || "—"}
                            </span>
                          )}
                        </td>

                        {/* Date */}
                        <td className="p-4 align-middle text-right text-muted-foreground text-xs whitespace-nowrap">
                          {formatDate(job.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
