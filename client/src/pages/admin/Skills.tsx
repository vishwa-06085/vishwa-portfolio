import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { skillsApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ICONS = ["Zap", "Cpu", "Terminal", "Globe", "Settings", "BookOpen", "Code", "Wrench", "Database", "Layers"];
const empty = { category: "", icon: "Code", items: [] as string[] };

export default function AdminSkills() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<any>(empty);
  const [newItem, setNewItem] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  async function load() {
    setLoading(true);
    try { setSkills(await skillsApi.get()); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  function openCreate() { setEditing(null); setForm({ ...empty, items: [] }); setNewItem(""); setDialogOpen(true); }
  function openEdit(s: any) { setEditing(s); setForm({ ...s }); setNewItem(""); setDialogOpen(true); }

  function addItem() {
    if (!newItem.trim()) return;
    setForm({ ...form, items: [...form.items, newItem.trim()] });
    setNewItem("");
  }

  function removeItem(idx: number) {
    setForm({ ...form, items: form.items.filter((_: any, i: number) => i !== idx) });
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (editing) await skillsApi.update(editing._id, form);
      else await skillsApi.create(form);
      toast({ title: editing ? "Skill group updated" : "Skill group created" });
      setDialogOpen(false);
      load();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    await skillsApi.delete(deleteId);
    toast({ title: "Skill group deleted" });
    setDeleteId(null);
    load();
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold font-heading">Skills</h1>
            <p className="text-muted-foreground text-sm mt-1">{skills.length} categories</p>
          </div>
          <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Add Category</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {skills.map(s => (
              <div key={s._id} className="glass-card p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{s.category}</h3>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(s)}><Pencil className="w-4 h-4" /></Button>
                    <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(s._id)}><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items?.map((item: string) => (
                    <span key={item} className="text-xs px-2 py-0.5 bg-white/5 rounded-full">{item}</span>
                  ))}
                </div>
              </div>
            ))}
            {skills.length === 0 && <p className="text-muted-foreground col-span-2 text-center py-12">No skill categories yet.</p>}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-background border-white/10 max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Skill Category" : "Add Skill Category"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label>Category Name *</Label>
              <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Icon</Label>
              <select value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })}
                className="w-full px-3 py-2 bg-background/50 border border-white/10 rounded-md text-sm text-foreground">
                {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input value={newItem} onChange={e => setNewItem(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addItem())}
                  placeholder="Add a skill and press Enter" className="bg-background/50 border-white/10" />
                <Button type="button" variant="outline" onClick={addItem} className="border-white/10 shrink-0">Add</Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {form.items?.map((item: string, idx: number) => (
                  <span key={idx} className="flex items-center gap-1 text-xs px-2 py-1 bg-white/5 rounded-full">
                    {item}
                    <button onClick={() => removeItem(idx)} className="text-muted-foreground hover:text-destructive"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving || !form.category} className="flex-1">
                {saving ? "Saving…" : editing ? "Update" : "Create"}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-white/10">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} description="This will permanently delete this skill category." />
    </AdminLayout>
  );
}
