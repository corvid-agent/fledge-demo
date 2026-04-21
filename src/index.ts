import { Hono } from "hono";
import { bookmarks } from "./routes/bookmarks";
import { health } from "./routes/health";

const app = new Hono();

app.route("/health", health);
app.route("/bookmarks", bookmarks);

export default {
	port: Number(process.env.PORT) || 3000,
	fetch: app.fetch,
};

export { app };
