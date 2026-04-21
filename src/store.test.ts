import { describe, expect, it, beforeEach } from "bun:test";
import { BookmarkStore } from "./store";

describe("BookmarkStore", () => {
	let store: BookmarkStore;

	beforeEach(() => {
		store = new BookmarkStore();
	});

	it("starts empty", () => {
		expect(store.size).toBe(0);
		expect(store.list()).toEqual([]);
	});

	it("adds a bookmark and returns it with an id", () => {
		const bm = store.add({
			url: "https://example.com",
			title: "Example",
			tags: ["test"],
		});
		expect(bm.id).toBeDefined();
		expect(bm.url).toBe("https://example.com");
		expect(bm.title).toBe("Example");
		expect(bm.tags).toEqual(["test"]);
		expect(bm.createdAt).toBeDefined();
		expect(store.size).toBe(1);
	});

	it("retrieves a bookmark by id", () => {
		const bm = store.add({
			url: "https://example.com",
			title: "Example",
			tags: [],
		});
		const found = store.get(bm.id);
		expect(found).toEqual(bm);
	});

	it("returns undefined for unknown id", () => {
		expect(store.get("nonexistent")).toBeUndefined();
	});

	it("lists bookmarks sorted newest first", () => {
		const first = store.add({
			url: "https://first.com",
			title: "First",
			tags: [],
		});
		const second = store.add({
			url: "https://second.com",
			title: "Second",
			tags: [],
		});
		const items = store.list();
		expect(items.length).toBe(2);
		expect(items[0].id).toBe(second.id);
		expect(items[1].id).toBe(first.id);
	});

	it("filters by tag", () => {
		store.add({
			url: "https://rust.com",
			title: "Rust",
			tags: ["lang", "systems"],
		});
		store.add({
			url: "https://ts.com",
			title: "TypeScript",
			tags: ["lang", "web"],
		});
		store.add({ url: "https://news.com", title: "News", tags: ["news"] });

		const langItems = store.findByTag("lang");
		expect(langItems.length).toBe(2);

		const webItems = store.findByTag("web");
		expect(webItems.length).toBe(1);
		expect(webItems[0].title).toBe("TypeScript");
	});

	it("removes a bookmark", () => {
		const bm = store.add({
			url: "https://example.com",
			title: "Example",
			tags: [],
		});
		expect(store.remove(bm.id)).toBe(true);
		expect(store.size).toBe(0);
		expect(store.get(bm.id)).toBeUndefined();
	});

	it("returns false when removing nonexistent bookmark", () => {
		expect(store.remove("nonexistent")).toBe(false);
	});
});
