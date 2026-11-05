import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { educationApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { dateInputRange, displayDateRange } from "@/lib/date-utils";

const empty = { degree: "", institution: "", department: "", year: "", startDate: "", endDate: "", cgpa: "", description: "", order: 0 };

export default function AdminEducation() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  async function load() {
    setLoading(true);
    try { setItems(await educationApi.get()); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  function openCreate() { setEditing(null); setForm(empty); setDialogOpen(true); }
  function openEdit(e: any) {
    setEditing(e);
    setForm({
      ...e,
      ...dateInputRange(e.startDate, e.endDate, e.year),
    });
    setDialogOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (editing) await educationApi.update(editing._id, form);
      else await educationApi.create(form);
      toast({ title: editing ? "Education updated" : "Education added" });
      setDialogOpen(false);
      load();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    await educationApi.delete(deleteId);
    toast({ title: "Education record deleted" });
    setDeleteId(null);
    load();
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold font-heading">Education</h1>
          <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Add Education</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="space-y-3">
            {items.map(e => (
              <div key={e._id} className="glass-card p-4 rounded-xl flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">{e.institution}</p>
                  <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{displayDateRange(e.startDate, e.endDate, e.year)}</span>
                    {e.cgpa && <span>CGPA: {e.cgpa}</span>}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(e)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(e._id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="text-center text-muted-foreground py-12">No education records yet.</p>}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background border-white/10 max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Education" : "Add Education"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label>Degree / Qualification *</Label>
              <Input value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Institution</Label>
              <Input value={form.institution} onChange={e => setForm({ ...form, institution: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Department</Label>
                <Input value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label>Year</Label>
                <Input value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} placeholder="2023 - 2027" className="bg-background/50 border-white/10" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Start Date</Label>
                <Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label>End Date</Label>
                <Input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="bg-background/50 border-white/10" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>CGPA / Percentage</Label>
              <Input value={form.cgpa} onChange={e => setForm({ ...form, cgpa: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving || !form.degree} className="flex-1">
                {saving ? "Saving…" : editing ? "Update" : "Create"}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/10">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} description="This will permanently delete this education record." />
    </AdminLayout>
  );
}
