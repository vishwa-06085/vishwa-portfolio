import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { certificatesApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { dateInputValue, displayIssueDate } from "@/lib/date-utils";

const empty = { name: "", organization: "", date: "", issueDate: "", verifyUrl: "" };

export default function AdminCertificates() {
  const [certs, setCerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(empty);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  async function load() {
    setLoading(true);
    try { setCerts(await certificatesApi.get()); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  function openCreate() { setEditing(null); setForm(empty); setImageFile(null); setDialogOpen(true); }
  function openEdit(c: any) {
    setEditing(c);
    setForm({ ...c, issueDate: dateInputValue(c.issueDate, c.date) });
    setImageFile(null);
    setDialogOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (editing) await certificatesApi.update(editing._id, form, imageFile || undefined);
      else await certificatesApi.create(form, imageFile || undefined);
      toast({ title: editing ? "Certificate updated" : "Certificate added" });
      setDialogOpen(false);
      load();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    await certificatesApi.delete(deleteId);
    toast({ title: "Certificate deleted" });
    setDeleteId(null);
    load();
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold font-heading">Certificates</h1>
            <p className="text-muted-foreground text-sm mt-1">{certs.length} total</p>
          </div>
          <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Add Certificate</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {certs.map(c => (
              <div key={c._id} className="glass-card p-4 rounded-xl flex gap-4">
                {c.imageUrl && <img src={c.imageUrl} alt={c.name} className="w-16 h-16 object-cover rounded-lg shrink-0" />}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{c.name}</h3>
                  <p className="text-xs text-muted-foreground">{c.organization}</p>
                  <p className="text-xs text-muted-foreground">{displayIssueDate(c.issueDate, c.date)}</p>
                  {c.verifyUrl && (
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-primary flex items-center gap-1 mt-1 hover:underline">
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(c)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(c._id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
            {certs.length === 0 && <p className="text-muted-foreground col-span-2 text-center py-12">No certificates yet.</p>}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background border-white/10 max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Certificate" : "Add Certificate"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label>Certificate Name *</Label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Organization</Label>
                <Input value={form.organization} onChange={e => setForm({ ...form, organization: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label>Issue Date</Label>
                <Input type="date" value={form.issueDate} onChange={e => setForm({ ...form, issueDate: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Verification URL</Label>
              <Input value={form.verifyUrl} onChange={e => setForm({ ...form, verifyUrl: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Certificate Image or PDF</Label>
              <Input type="file" accept="image/*,application/pdf" onChange={e => setImageFile(e.target.files?.[0] || null)} className="bg-background/50 border-white/10" />
              {editing?.imageUrl && !imageFile && <img src={editing.imageUrl} className="h-20 rounded-lg mt-2 object-cover" />}
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving || !form.name} className="flex-1">
                {saving ? "Saving…" : editing ? "Update" : "Create"}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/10">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} description="This will permanently delete this certificate." />
    </AdminLayout>
  );
}
