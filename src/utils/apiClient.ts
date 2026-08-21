import { APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get<T = unknown>(url: string): Promise<{ status: number; body: T }> {
    const response = await this.request.get(url);
    return { status: response.status(), body: (await response.json()) as T };
  }

  async post<T = unknown>(url: string, data: unknown): Promise<{ status: number; body: T }> {
    const response = await this.request.post(url, { data });
    return { status: response.status(), body: (await response.json()) as T };
  }
}
