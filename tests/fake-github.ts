// A stand-in for the few GitHub endpoints the site uses. Run it alone for browser tests: node tests/fake-github.ts 8790
import { createServer } from "node:http";

export const state = { file: null as null | { content: string; sha: string }, commits: 0, private: true, canWrite: true, down: 0, conflictOnce: null as null | (() => void), big: false, dropOnce: false };
export const server = createServer(async (req, res) => {
  const send = (code: number, body: object = {}) => { res.writeHead(code, { "content-type": "application/json", "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, PUT" }); res.end(JSON.stringify(body)); };
  if (req.method === "OPTIONS") return send(204);
  if (state.down) return send(state.down);
  if (req.headers.authorization !== "Bearer good") return send(401);
  if (!req.url?.startsWith("/repos/me/progress")) return send(404);
  if (req.url === "/repos/me/progress") return send(200, { private: state.private });
  if (req.method === "GET") return state.file ? send(200, state.big ? { encoding: "none", content: "", sha: state.file.sha } : { encoding: "base64", ...state.file }) : send(404);
  let text = ""; for await (const c of req) text += c;
  const body = JSON.parse(text);
  if (!state.canWrite) return send(403);
  if (state.conflictOnce) { state.conflictOnce(); state.conflictOnce = null; }
  if ((state.file?.sha ?? undefined) !== body.sha) return send(state.file && !body.sha ? 422 : 409);
  state.file = { content: body.content.replace(/.{60}/g, "$&\n"), sha: `s${++state.commits}` };
  if (state.dropOnce) { state.dropOnce = false; return req.socket.destroy(); } // saved, but the answer never arrives
  send(state.commits === 1 ? 201 : 200);
});
export const text = () => Buffer.from(state.file!.content, "base64").toString("utf8");
if (process.argv[1]?.endsWith("fake-github.ts")) server.listen(Number(process.argv[2] ?? 8790));
