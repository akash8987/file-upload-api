const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/upload") {
        const fileStream = fs.createWriteStream("uploaded.bin");
        req.pipe(fileStream);

        req.on("end", () => {
            res.writeHead(200);
            res.end("Upload successful");
        });
        return;
    }

    res.writeHead(404);
    res.end();
});

server.listen(3000);
