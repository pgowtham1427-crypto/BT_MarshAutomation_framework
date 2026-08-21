import { test, expect } from '@playwright/test';
import { ApiClient } from '@utils/apiClient';

interface User {
  id: number;
  name: string;
  email: string;
}

test.describe('Users API', () => {
  test('GET /users/1 returns a valid user', async ({ request }) => {
    const api = new ApiClient(request);
    const { status, body } = await api.get<User>('/users/1');

    expect(status).toBe(200);
    expect(body.id).toBe(1);
    expect(body.email).toContain('@');
  });
});
