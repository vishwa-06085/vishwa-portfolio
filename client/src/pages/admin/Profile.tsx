import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { profileApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { User, Upload } from "lucide-react";

export default function AdminProfile() {
  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    profileApi.get().then(data => { setForm(data); setPhotoPreview(data.photoUrl || ""); }).finally(() => setLoading(false));
  }, []);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  async function handleSave() {
    setSaving(true);
    try {
      let updatedProfile = form;
      if (photoFile) {
        const { photoUrl } = await profileApi.uploadPhoto(photoFile);
        updatedProfile = { ...form, photoUrl };
        setForm(updatedProfile);
        setPhotoPreview(photoUrl);
        setPhotoFile(null);
      }
      await profileApi.update(updatedProfile);
      toast({ title: "Profile updated successfully" });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  }

  function f(key: string) {
    return { value: form[key] || "", onChange: (e: any) => setForm({ ...form, [key]: e.target.value }) };
  }

  if (loading) return <AdminLayout><div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold font-heading mb-6">Profile</h1>

        <div className="glass-card p-6 rounded-xl space-y-6">
          {/* Photo */}
          <div className="flex items-center gap-6">
            <div className="relative">
              {photoPreview ? (
                <img src={photoPreview} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-primary/30" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                  <User className="w-10 h-10 text-primary/50" />
                </div>
              )}
            </div>
            <div>
              <Label className="block mb-2">Profile Photo</Label>
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm transition-colors border border-white/10">
                <Upload className="w-4 h-4" /> Choose Photo
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
              <p className="text-xs text-muted-foreground mt-1">Max 5MB. JPG, PNG, WebP.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input {...f("name")} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Professional Title</Label>
              <Input {...f("title")} className="bg-background/50 border-white/10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tagline</Label>
            <Input {...f("tagline")} className="bg-background/50 border-white/10" />
          </div>

          <div className="space-y-1.5">
            <Label>About / Bio</Label>
            <Textarea {...f("about")} className="bg-background/50 border-white/10 min-h-[120px]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input {...f("email")} type="email" className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input {...f("phone")} className="bg-background/50 border-white/10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Location</Label>
            <Input {...f("location")} className="bg-background/50 border-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>LinkedIn URL</Label>
              <Input value={form.social?.linkedin || ""} onChange={e => setForm({ ...form, social: { ...form.social, linkedin: e.target.value } })} className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-1.5">
              <Label>GitHub URL</Label>
              <Input value={form.social?.github || ""} onChange={e => setForm({ ...form, social: { ...form.social, github: e.target.value } })} className="bg-background/50 border-white/10" />
            </div>
          </div>

          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? "Saving…" : "Save Profile"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
