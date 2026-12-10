const http = require("http");
const { callbackify } = require("util");
//http module
const server = http.createServer((req, res) => {
//request callback
setTimeout(() => {
        res.writeHead(200, { "Context-Type": "text/html"});
//response header
    res.end(`<html>
        <body>
        <h1 style= "color:purple;" >Hi, This is my First Server</h1>
        </body>
        </html>`);
//response
}, 5000);


});
server.listen(3000, () => {
//port 300
    console.log("Server is running at http://localhost:3000");
});