import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(fileURLToPath(new URL(".", import.meta.url)));
const porta = Number(process.env.PORT) || 8000;
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

const servidor = createServer(async (requisicao, resposta) => {
  if (requisicao.method !== "GET" && requisicao.method !== "HEAD") {
    resposta.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    resposta.end("Método não permitido");
    return;
  }

  let caminho;
  try {
    caminho = decodeURIComponent(new URL(requisicao.url, "http://localhost").pathname);
  } catch {
    resposta.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    resposta.end("Endereço inválido");
    return;
  }

  const relativo = caminho === "/" ? "index.html" : caminho.replace(/^\/+/, "");
  const arquivo = resolve(raiz, relativo);

  if (arquivo !== raiz && !arquivo.startsWith(raiz + sep)) {
    resposta.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    resposta.end("Acesso negado");
    return;
  }

  try {
    const conteudo = await readFile(arquivo);
    resposta.writeHead(200, {
      "Content-Type": tipos[extname(arquivo).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    resposta.end(requisicao.method === "HEAD" ? undefined : conteudo);
  } catch (erro) {
    const status = erro.code === "ENOENT" || erro.code === "EISDIR" ? 404 : 500;
    resposta.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
    resposta.end(status === 404 ? "Arquivo não encontrado" : "Erro interno do servidor");
  }
});

servidor.listen(porta, "127.0.0.1", () => {
  process.stdout.write(`Catálogo Já disponível em http://localhost:${porta}\n`);
});
