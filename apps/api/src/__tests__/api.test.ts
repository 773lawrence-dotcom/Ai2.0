import { buildApp } from '../app';
import { seedUsers } from '../services/user-store';

describe('API Server', () => {
  let app: Awaited<ReturnType<typeof buildApp>>;

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    await seedUsers();
    app = await buildApp();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health returns 200', async () => {
    const response = await app.inject({ method: 'GET', url: '/health' });
    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.status).toBe('ok');
  });

  it('POST /auth/login returns token for valid credentials', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'admin@ai2.local', password: 'Admin@123!' },
    });
    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.token).toBeDefined();
    expect(body.user.role).toBe('admin');
  });

  it('POST /auth/login returns 401 for invalid credentials', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'admin@ai2.local', password: 'wrong-password' },
    });
    expect(response.statusCode).toBe(401);
  });

  it('GET /plugins returns 401 without token', async () => {
    const response = await app.inject({ method: 'GET', url: '/plugins' });
    expect(response.statusCode).toBe(401);
  });

  it('GET /plugins returns 200 with valid token', async () => {
    const loginRes = await app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'admin@ai2.local', password: 'Admin@123!' },
    });
    const { token } = JSON.parse(loginRes.body);

    const response = await app.inject({
      method: 'GET',
      url: '/plugins',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(response.statusCode).toBe(200);
  });

  it('POST /activate without Tony-Stark phrase returns 400', async () => {
    const loginRes = await app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'admin@ai2.local', password: 'Admin@123!' },
    });
    const { token } = JSON.parse(loginRes.body);

    const response = await app.inject({
      method: 'POST',
      url: '/activate',
      headers: { authorization: `Bearer ${token}` },
      payload: { command: 'just a regular command' },
    });
    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.triggered).toBe(false);
  });

  it('GET /developer/dashboard returns 200 with valid token', async () => {
    const loginRes = await app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: { email: 'developer@ai2.local', password: 'Dev@123!' },
    });
    const { token } = JSON.parse(loginRes.body);

    const response = await app.inject({
      method: 'GET',
      url: '/developer/dashboard',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(response.statusCode).toBe(200);
  });
});
