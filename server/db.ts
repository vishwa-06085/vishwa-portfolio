import mongoose from "mongoose";

const CONNECTION_OPTIONS = {
  serverSelectionTimeoutMS: 8000,
  connectTimeoutMS: 10000,
};
const MAX_RETRY_DELAY_MS = 30000;

let connectionAttempt: Promise<void> | null = null;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let retryDelayMs = 1000;
let reconnectEnabled = false;

function logConnectionFailure(error: unknown) {
  const failure = error as { name?: string; code?: string };
  const details = [failure.name || "ConnectionError", failure.code].filter(Boolean).join(" ");
  console.error(`[mongodb] connection failed (${details}); retrying in ${Math.round(retryDelayMs / 1000)}s`);
}

function scheduleReconnect() {
  if (!reconnectEnabled || retryTimer) return;
  const delay = retryDelayMs;
  retryDelayMs = Math.min(retryDelayMs * 2, MAX_RETRY_DELAY_MS);
  retryTimer = setTimeout(() => {
    retryTimer = null;
    void connectDB().catch((error: unknown) => {
      logConnectionFailure(error);
      scheduleReconnect();
    });
  }, delay);
  retryTimer.unref();
}

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (connectionAttempt) return connectionAttempt;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI environment variable is not set");

  connectionAttempt = mongoose.connect(uri, CONNECTION_OPTIONS)
    .then(() => {
      retryDelayMs = 1000;
      if (retryTimer) clearTimeout(retryTimer);
      retryTimer = null;
      console.log("[mongodb] connected");
    })
    .then(() => undefined)
    .finally(() => {
      connectionAttempt = null;
    });

  return connectionAttempt;
}

export function startDBConnection() {
  reconnectEnabled = true;
  mongoose.connection.on("connected", () => {
    retryDelayMs = 1000;
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = null;
  });
  mongoose.connection.on("disconnected", () => {
    if (!reconnectEnabled) return;
    console.warn("[mongodb] disconnected; reconnecting");
    scheduleReconnect();
  });

  void connectDB().catch((error: unknown) => {
    logConnectionFailure(error);
    scheduleReconnect();
  });
}
