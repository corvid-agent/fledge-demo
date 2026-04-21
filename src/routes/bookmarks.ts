import { Hono } from "hono";
import { z } from "zod";
import { type Bookmark, BookmarkStore } from "../store";

const bookmarks = new Hono();
const store = new BookmarkStore();

const CreateBookmarkSchema = z.object({
	url: z.string().url(),
	title: z.string().min(1).max(200),
	tags: z.array(z.string()).optional().default([]),
});

bookmarks.get("/", (c) => {
	const tag = c.req.query("tag");
	const items = tag ? store.findByTag(tag) : store.list();
	return c.json(items);
});

bookmarks.get("/:id", (c) => {
	const id = c.req.param("id");
	const item = store.get(id);
	if (!item) {
		return c.json({ error: "not found" }, 404);
	}
	return c.json(item);
});

bookmarks.post("/", async (c) => {
	const body = await c.req.json();
	const parsed = CreateBookmarkSchema.safeParse(body);
	if (!parsed.success) {
		return c.json({ error: parsed.error.flatten() }, 400);
	}
	const bookmark = store.add(parsed.data);
	return c.json(bookmark, 201);
});

bookmarks.delete("/:id", (c) => {
	const id = c.req.param("id");
	const deleted = store.remove(id);
	if (!deleted) {
		return c.json({ error: "not found" }, 404);
	}
	return c.json({ deleted: true });
});

export { bookmarks };
