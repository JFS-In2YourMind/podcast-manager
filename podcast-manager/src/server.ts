import http from "http";
import { routes } from "./routes";

const server = http.createServer((req, res) => {
  routes(req, res);
});

server.listen(3333, () => {
  console.log("🚀 Podcast Manager rodando em http://localhost:3333");
});
