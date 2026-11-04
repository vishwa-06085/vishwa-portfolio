import { useCallback, useEffect, useState } from "react";
import { Mail, MailOpen, RefreshCw, Trash2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { ContactMessage, messagesApi } from "@/lib/api";

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    setError("");
    try {
      setMessages(await messagesApi.getAll());
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load messages.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  async function toggleRead(message: ContactMessage) {
    setBusyId(message._id);
    setError("");
    try {
      const updated = await messagesApi.setRead(message._id, !message.isRead);
      setMessages((current) => current.map((item) => item._id === updated._id ? updated : item));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to update message status.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteMessage() {
    if (!deletingId) return;
    setBusyId(deletingId);
    setError("");
    try {
      await messagesApi.delete(deletingId);
      setMessages((current) => current.filter((item) => item._id !== deletingId));
      setDeletingId(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to delete message.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-heading">Messages</h1>
            <p className="text-muted-foreground mt-1">Messages sent through your portfolio contact form.</p>
          </div>
          <Button variant="outline" onClick={() => void loadMessages()} disabled={loading}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {error && <p role="alert" className="mb-5 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="glass-card rounded-xl p-8 text-center text-muted-foreground">
            No messages yet.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <article
                key={message._id}
                className={`glass-card rounded-xl p-5 sm:p-6 ${message.isRead ? "" : "border border-primary/30"}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {message.isRead
                        ? <MailOpen className="w-4 h-4 text-muted-foreground shrink-0" />
                        : <Mail className="w-4 h-4 text-primary shrink-0" />}
                      <h2 className="font-semibold text-lg break-words">{message.name}</h2>
                      {!message.isRead && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">Unread</span>
                      )}
                    </div>
                    <a
                      href={`mailto:${message.email}`}
                      className="mt-1 inline-block text-sm text-muted-foreground hover:text-primary break-all"
                    >
                      {message.email}
                    </a>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {new Date(message.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void toggleRead(message)}
                      disabled={busyId === message._id}
                    >
                      {message.isRead ? "Mark unread" : "Mark read"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeletingId(message._id)}
                      disabled={busyId === message._id}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {message.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deletingId !== null}
        title="Delete this message?"
        description="This message will be permanently deleted."
        onCancel={() => setDeletingId(null)}
        onConfirm={() => void deleteMessage()}
      />
    </AdminLayout>
  );
}
