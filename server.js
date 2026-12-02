import http from "http"
http.createServer((req, res) => {
  res.end("hello from Node.js Server in Docker!\n");
}).listen(3000);
