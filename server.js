import http from "http"
http.createServer((req, res) => {
  res.end("hello from Node.js Server in Docker!\n and it is also runnning from jenkins");
}).listen(3000);
