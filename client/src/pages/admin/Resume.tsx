import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { profileApi, resumeUrls } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { FileText, Upload, ExternalLink, Download, CheckCircle } from "lucide-react";

export default function AdminResume() {
  const [resumeUrl, setResumeUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    profileApi.get().then(data => setResumeUrl(data.resumeUrl || ""));
  }, []);

  async function handleUpload() {
    if (!file) return;
    setUploading(true);
    try {
      const { resumeUrl: url } = await profileApi.uploadResume(file);
      setResumeUrl(url);
      setFile(null);
      toast({ title: "Resume uploaded successfully" });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setUploading(false); }
  }

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold font-heading mb-6">Resume</h1>

        <div className="glass-card p-6 rounded-xl space-y-6">
          {resumeUrl ? (
            <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
              <CheckCircle className="w-6 h-6 text-green-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-green-400">Resume uploaded</p>
                <p className="text-xs text-muted-foreground truncate mt-0.5">{resumeUrl}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={resumeUrls.view} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm">
                    <ExternalLink className="mr-1 h-4 w-4" /> View Resume
                  </Button>
                </a>
                <a href={resumeUrls.download}>
                  <Button variant="outline" size="sm">
                    <Download className="mr-1 h-4 w-4" /> Download Resume
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
              <FileText className="w-6 h-6 text-muted-foreground shrink-0" />
              <p className="text-sm text-muted-foreground">No resume uploaded yet.</p>
            </div>
          )}

          <div className="space-y-3">
            <Label>Upload New Resume (PDF)</Label>
            <div className="flex gap-3">
              <label className="flex-1 cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm transition-colors border border-white/10">
                <Upload className="w-4 h-4 shrink-0" />
                <span className="truncate">{file ? file.name : "Choose PDF file"}</span>
                <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)} />
              </label>
              <Button onClick={handleUpload} disabled={!file || uploading} className="shrink-0">
                {uploading ? "Uploading…" : "Upload"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Max 5MB. PDF only. This will replace the existing resume.</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
