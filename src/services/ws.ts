import type { WSEvent, Stage, LogEntry } from "../types/agent";
import { useAgentStore } from "../stores/agentStore";

type EventHandler = (event: WSEvent) => void;

function getWsBase(): string {
  const envBase = import.meta.env.VITE_WS_BASE;
  if (envBase) return envBase;

  const apiBase = import.meta.env.VITE_API_BASE;
  if (apiBase?.startsWith("http")) return apiBase.replace(/^http/, "ws");

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const path = apiBase || "/a2uiapi";
  return `${protocol}//${window.location.host}${path}`;
}

const WS_BASE = getWsBase();
const MAX_RECONNECT_ATTEMPTS = 3;
const RECONNECT_BASE_DELAY = 1000; // 1s
const HEARTBEAT_INTERVAL = 30000; // 30s

export class AgentWebSocket {
  private ws: WebSocket | null = null;
  private taskId: string | null = null;
  private handlers: Map<string, Set<EventHandler>> = new Map();
  private reconnectAttempts = 0;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private intentionalClose = false;

  connect(taskId: string): void {
    this.taskId = taskId;
    this.intentionalClose = false;
    this.reconnectAttempts = 0;
    this._connect();
  }

  private _connect(): void {
    if (!this.taskId) return;

    const store = useAgentStore.getState();
    store.setWSStatus("connecting");

    const url = `${WS_BASE}/ws/${this.taskId}`;
    this.ws = new WebSocket(url);

    this.ws.onopen = () => {
      store.setWSStatus("connected");
      this.reconnectAttempts = 0;
      this._startHeartbeat();
    };

    this.ws.onmessage = (event) => {
      try {
        const data: WSEvent = JSON.parse(event.data);
        this._dispatch(data.type, data);
        this._handleEvent(data);
      } catch {
        // Ignore unparseable messages
      }
    };

    this.ws.onclose = () => {
      store.setWSStatus("disconnected");
      this._stopHeartbeat();

      if (!this.intentionalClose && this.reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
        this.reconnectAttempts++;
        store.setWSStatus("reconnecting");
        const delay = RECONNECT_BASE_DELAY * Math.pow(2, this.reconnectAttempts - 1);
        setTimeout(() => this._connect(), delay);
      }
    };

    this.ws.onerror = () => {
      // onclose will fire after this
    };
  }

  private _handleEvent(event: WSEvent): void {
    const store = useAgentStore.getState();

    switch (event.type) {
      case "snapshot": {
        const s = event as WSEvent & { stage: Stage; logs: LogEntry[] };
        store.setStage(s.stage);
        if (s.logs) s.logs.forEach((l) => store.addLog(l));
        break;
      }

      case "stage_change": {
        const s = event as WSEvent & { stage: Stage; timestamp: number };
        store.setStage(s.stage);
        store.addStageHistory({
          from: store.stage,
          to: s.stage,
          action: "ws_event",
          timestamp: s.timestamp,
        });
        break;
      }

      case "log": {
        const l = event as WSEvent & { content: string; level: "info" | "warn" | "error"; timestamp: number };
        store.addLog({ content: l.content, level: l.level, timestamp: l.timestamp });
        break;
      }

      case "result": {
        const r = event as WSEvent & { stage: Stage; data: Record<string, unknown> };
        switch (r.stage) {
          case "GENERATING_SPEC":
            store.setStructuredRequirement(r.data as never);
            break;
          case "RETRIEVING_ASSETS":
            store.setCandidateAssets(r.data as never);
            break;
          case "MATCHING_ASSETS":
            store.setMatchResult(r.data as never);
            break;
          case "GENERATING_PLAN":
            store.setPlan(r.data as never);
            break;
          case "GENERATING_TASKS":
            store.setTasksMarkdown((r.data as { markdown: string }).markdown);
            break;
        }
        break;
      }

      case "error": {
        const e = event as WSEvent & { message: string };
        store.setError(e.message);
        store.addLog({ content: `Error: ${e.message}`, level: "error", timestamp: Date.now() });
        break;
      }
    }
  }

  // Event subscription
  on(eventType: string, handler: EventHandler): () => void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, new Set());
    }
    this.handlers.get(eventType)!.add(handler);
    return () => {
      this.handlers.get(eventType)?.delete(handler);
    };
  }

  private _dispatch(type: string, data: WSEvent): void {
    const handlers = this.handlers.get(type);
    if (handlers) {
      handlers.forEach((h) => h(data));
    }
    // Also dispatch to "*" wildcard handlers
    const wildcard = this.handlers.get("*");
    if (wildcard) {
      wildcard.forEach((h) => h(data));
    }
  }

  // Send
  send(eventType: string, payload: Record<string, unknown> = {}): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type: eventType, ...payload }));
    }
  }

  confirm(): void {
    this.send("confirm");
  }

  reject(): void {
    this.send("reject");
  }

  correct(content: string): void {
    this.send("correction", { content });
  }

  // Heartbeat
  private _startHeartbeat(): void {
    this._stopHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ type: "ping" }));
      }
    }, HEARTBEAT_INTERVAL);
  }

  private _stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  // Cleanup
  close(): void {
    this.intentionalClose = true;
    this._stopHeartbeat();
    this.ws?.close();
    this.ws = null;
  }

  get readyState(): number {
    return this.ws?.readyState ?? WebSocket.CLOSED;
  }
}
