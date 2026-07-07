import type { CreateTaskResponse, TaskStateSnapshot, ApiError } from "../types/agent";

const API_BASE = "http://localhost:8000";

class HttpClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const message = (body as { detail?: string }).detail || `HTTP ${res.status}`;
      throw { statusCode: res.status, message, name: "ApiError" } as ApiError;
    }

    return res.json();
  }

  async createTask(requirement: string, businessType?: string): Promise<CreateTaskResponse> {
    return this.request<CreateTaskResponse>("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ requirement, business_type: businessType || "" }),
    });
  }

  async getTaskState(taskId: string): Promise<TaskStateSnapshot> {
    return this.request<TaskStateSnapshot>(`/api/tasks/${taskId}/state`);
  }
}

export const api = new HttpClient(API_BASE);
