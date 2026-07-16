import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const requestedRoot = process.argv[2] ?? ".";
const port = Number(process.argv[3] ?? 5173);
const root = resolve(process.cwd(), requestedRoot);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "") || "index.html";
  const filePath = resolve(root, relativePath);

  if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const info = await stat(filePath);
    const finalPath = info.isDirectory() ? resolve(filePath, "index.html") : filePath;
    response.writeHead(200, {
      "Content-Type": types[extname(finalPath)] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    createReadStream(finalPath).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`BTD6 Randomizer: http://127.0.0.1:${port}`);
});
