export interface Bookmark {
	id: string;
	url: string;
	title: string;
	tags: string[];
	createdAt: string;
	order: number;
}

export class BookmarkStore {
	private items: Map<string, Bookmark> = new Map();
	private counter = 0;

	add(data: { url: string; title: string; tags: string[] }): Bookmark {
		const id = crypto.randomUUID();
		const bookmark: Bookmark = {
			id,
			url: data.url,
			title: data.title,
			tags: data.tags,
			createdAt: new Date().toISOString(),
			order: this.counter++,
		};
		this.items.set(id, bookmark);
		return bookmark;
	}

	get(id: string): Bookmark | undefined {
		return this.items.get(id);
	}

	list(): Bookmark[] {
		return [...this.items.values()].sort((a, b) => b.order - a.order);
	}

	findByTag(tag: string): Bookmark[] {
		return this.list().filter((b) => b.tags.includes(tag));
	}

	remove(id: string): boolean {
		return this.items.delete(id);
	}

	get size(): number {
		return this.items.size;
	}
}
