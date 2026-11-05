import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { projectsApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Github, ExternalLink, Star, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const empty = { title: "", category: "", description: "", tech: "", githubUrl: "", demoUrl: "", featured: false, published: true };

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(empty);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState("");
  const { toast } = useToast();

  async function load() {
    setLoading(true);
    try { setProjects(await projectsApi.getAll()); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  function openCreate() {
    setEditing(null);
    setForm(empty);
    setImageFile(null);
    setFormError("");
    setDialogOpen(true);
  }

  function openEdit(p: any) {
    setEditing(p);
    setForm({ ...p, tech: Array.isArray(p.tech) ? p.tech.join(", ") : p.tech });
    setImageFile(null);
    setFormError("");
    setDialogOpen(true);
  }

  async function handleSave() {
    if (!form.title.trim()) {
      setFormError("Enter a project title.");
      return;
    }
    if (imageFile && (!imageFile.type.startsWith("image/") || imageFile.size > 5 * 1024 * 1024)) {
      setFormError("Choose an image smaller than 5 MB.");
      return;
    }
    setFormError("");
    setSaving(true);
    try {
      const data = { ...form, tech: form.tech.split(",").map((t: string) => t.trim()).filter(Boolean) };
      if (editing) await projectsApi.update(editing._id, data, imageFile || undefined);
      else await projectsApi.create(data, imageFile || undefined);
      toast({ title: editing ? "Project updated" : "Project created" });
      setDialogOpen(false);
      load();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    await projectsApi.delete(deleteId);
    toast({ title: "Project deleted" });
    setDeleteId(null);
    load();
  }

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold font-heading">Projects</h1>
            <p className="text-muted-foreground text-sm mt-1">{projects.length} total</p>
          </div>
          <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Add Project</Button>
        </div>

        <Input placeholder="Search projects…" value={search} onChange={e => setSearch(e.target.value)} className="mb-6 bg-background/50 border-white/10" />

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="space-y-3">
            {filtered.map(p => (
              <div key={p._id} className="glass-card p-4 rounded-xl flex items-start gap-4">
                {p.imageUrl && <img src={p.imageUrl} alt={p.title} className="w-16 h-16 object-cover rounded-lg shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{p.title}</h3>
                    {p.featured && <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />}
                    <Badge variant={p.published ? "default" : "secondary"} className="text-xs">
                      {p.published ? "Published" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.category}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.tech?.slice(0, 4).map((t: string) => (
                      <span key={t} className="text-xs px-2 py-0.5 bg-white/5 rounded">{t}</span>
                    ))}
                    {p.tech?.length > 4 && <span className="text-xs text-muted-foreground">+{p.tech.length - 4}</span>}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(p._id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No projects found.</p>}
          </div>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background border-white/10 max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Project" : "Add Project"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Title *</Label>
                <Input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-background/50 border-white/10 min-h-[100px]" />
            </div>
            <div className="space-y-1.5">
              <Label>Technologies (comma-separated)</Label>
              <Input value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })} placeholder="React, Node.js, MongoDB" className="bg-background/50 border-white/10" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>GitHub URL</Label>
                <Input value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label>Demo URL</Label>
                <Input value={form.demoUrl} onChange={e => setForm({ ...form, demoUrl: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Project Image</Label>
              <Input type="file" accept="image/*" onChange={e => { setImageFile(e.target.files?.[0] || null); setFormError(""); }} className="bg-background/50 border-white/10" />
              {editing?.imageUrl && !imageFile && <img src={editing.imageUrl} className="h-20 rounded-lg mt-2 object-cover" />}
            </div>
            {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} className="accent-primary" />
                Featured
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} className="accent-primary" />
                Published
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving || !form.title} className="flex-1">
                {saving ? "Saving…" : editing ? "Update" : "Create"}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/10">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        description="This will permanently delete the project."
      />
    </AdminLayout>
  );
}
