const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("./src/data/db.json");

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

server.use(router);

server.listen(3500, () => {
  console.log("Server running on port 3500");
});