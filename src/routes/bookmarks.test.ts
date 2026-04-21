import { describe, expect, it } from "bun:test";
import { app } from "../index";

describe("GET /health", () => {
	it("returns ok status", async () => {
		const res = await app.request("/health");
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(body.status).toBe("ok");
		expect(body.timestamp).toBeDefined();
	});
});

describe("POST /bookmarks", () => {
	it("creates a bookmark with valid data", async () => {
		const res = await app.request("/bookmarks", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				url: "https://fledge.dev",
				title: "Fledge CLI",
				tags: ["tools", "dev"],
			}),
		});
		expect(res.status).toBe(201);
		const body = await res.json();
		expect(body.id).toBeDefined();
		expect(body.url).toBe("https://fledge.dev");
		expect(body.title).toBe("Fledge CLI");
	});

	it("rejects invalid url", async () => {
		const res = await app.request("/bookmarks", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ url: "not-a-url", title: "Bad" }),
		});
		expect(res.status).toBe(400);
	});

	it("rejects empty title", async () => {
		const res = await app.request("/bookmarks", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ url: "https://example.com", title: "" }),
		});
		expect(res.status).toBe(400);
	});
});

describe("GET /bookmarks", () => {
	it("returns a list", async () => {
		const res = await app.request("/bookmarks");
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(Array.isArray(body)).toBe(true);
	});
});

describe("GET /bookmarks/:id", () => {
	it("returns 404 for unknown id", async () => {
		const res = await app.request("/bookmarks/nonexistent");
		expect(res.status).toBe(404);
	});
});

describe("DELETE /bookmarks/:id", () => {
	it("returns 404 for unknown id", async () => {
		const res = await app.request("/bookmarks/nonexistent", {
			method: "DELETE",
		});
		expect(res.status).toBe(404);
	});
});
