const net = require("net");

// Creating a TCP Server
const server = net.createServer();

server.on("error", (err) => {
  console.log(err);
});

server.on("connection", (socket) => {
  console.log("Connected", socket.remotePort, socket.remoteAddress);

  socket.on("end", () => {
    // FIN received. The connection will be closed automatically.
    console.log("EOF.");
  });

  socket.on("data", (data) => {
    console.log("data:", data);
    socket.write(data); // echo back the data.

    if (data.includes("q")) {
      console.log("closing.");
      socket.end(); // this will send FIN and close the connection.
    }
  });
});

server.listen({ host: "127.0.0.1", port: 1234 }, () => {
  console.log(server.address());
  console.log("Listening...");
});

// We can test this TCP server by running this command in terminal -> nc -v 127.0.0.1 1234
