const { test, expect } = require("@playwright/test");

const API_BASE = "https://reqres.in/api";

test.describe("API Tests (reqres.in) @api @regression", () => {
  test.describe("GET Requests", () => {
    test("should get a list of users successfully", async ({ request }) => {
      const response = await request.get(`${API_BASE}/users?page=1`);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty("data");
      expect(Array.isArray(body.data)).toBe(true);
      expect(body.data.length).toBeGreaterThan(0);
      expect(body.page).toBe(1);
    });

    test("should get a single user by id", async ({ request }) => {
      const response = await request.get(`${API_BASE}/users/2`);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.data.id).toBe(2);
      expect(body.data).toHaveProperty("email");
      expect(body.data).toHaveProperty("first_name");
    });

    test("should return 404 for non-existent user", async ({ request }) => {
      const response = await request.get(`${API_BASE}/users/999`);
      expect(response.status()).toBe(404);
    });

    test("should get list of resources", async ({ request }) => {
      const response = await request.get(`${API_BASE}/unknown`);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(Array.isArray(body.data)).toBe(true);
    });

    test("should support pagination", async ({ request }) => {
      const page1 = await (await request.get(`${API_BASE}/users?page=1`)).json();
      const page2 = await (await request.get(`${API_BASE}/users?page=2`)).json();
      expect(page1.page).toBe(1);
      expect(page2.page).toBe(2);
      const ids1 = page1.data.map((u) => u.id);
      const ids2 = page2.data.map((u) => u.id);
      expect(ids1.some((id) => ids2.includes(id))).toBe(false);
    });
  });

  test.describe("POST Requests", () => {
    test("should create a new user", async ({ request }) => {
      const newUser = { name: "John Doe", job: "QA Engineer" };
      const response = await request.post(`${API_BASE}/users`, { data: newUser });
      expect(response.status()).toBe(201);
      const body = await response.json();
      expect(body.name).toBe(newUser.name);
      expect(body.job).toBe(newUser.job);
      expect(body).toHaveProperty("id");
      expect(body).toHaveProperty("createdAt");
    });

    test("should register a user successfully", async ({ request }) => {
      const response = await request.post(`${API_BASE}/register`, {
        data: { email: "eve.holt@reqres.in", password: "pistol" },
      });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty("id");
      expect(body).toHaveProperty("token");
    });

    test("should fail registration without password", async ({ request }) => {
      const response = await request.post(`${API_BASE}/register`, {
        data: { email: "sydney@fife" },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBe("Missing password");
    });

    test("should login successfully via API", async ({ request }) => {
      const response = await request.post(`${API_BASE}/login`, {
        data: { email: "eve.holt@reqres.in", password: "cityslicka" },
      });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty("token");
    });

    test("should fail login without password", async ({ request }) => {
      const response = await request.post(`${API_BASE}/login`, {
        data: { email: "peter@klaven" },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBe("Missing password");
    });
  });

  test.describe("PUT / PATCH Requests", () => {
    test("should update a user with PUT", async ({ request }) => {
      const updatedUser = { name: "Jane Doe", job: "Senior QA" };
      const response = await request.put(`${API_BASE}/users/2`, {
        data: updatedUser,
      });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.name).toBe(updatedUser.name);
      expect(body.job).toBe(updatedUser.job);
      expect(body).toHaveProperty("updatedAt");
    });

    test("should patch a user with PATCH", async ({ request }) => {
      const patch = { job: "Lead QA Engineer" };
      const response = await request.patch(`${API_BASE}/users/2`, { data: patch });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.job).toBe(patch.job);
      expect(body).toHaveProperty("updatedAt");
    });
  });

  test.describe("DELETE Requests", () => {
    test("should delete a user", async ({ request }) => {
      const response = await request.delete(`${API_BASE}/users/2`);
      expect(response.status()).toBe(204);
    });
  });

  test.describe("Response Schema Validation", () => {
    test("should validate complete user list response structure", async ({
      request,
    }) => {
      const response = await request.get(`${API_BASE}/users?page=1`);
      const body = await response.json();
      expect(body).toMatchObject({
        page: expect.any(Number),
        per_page: expect.any(Number),
        total: expect.any(Number),
        total_pages: expect.any(Number),
        data: expect.any(Array),
        support: expect.any(Object),
      });
      body.data.forEach((user) => {
        expect(user).toMatchObject({
          id: expect.any(Number),
          email: expect.any(String),
          first_name: expect.any(String),
          last_name: expect.any(String),
          avatar: expect.any(String),
        });
      });
    });

    test("should validate created user response structure", async ({ request }) => {
      const response = await request.post(`${API_BASE}/users`, {
        data: { name: "Test User", job: "Tester" },
      });
      const body = await response.json();
      expect(body).toMatchObject({
        name: expect.any(String),
        job: expect.any(String),
        id: expect.any(String),
        createdAt: expect.any(String),
      });
    });
  });
});
