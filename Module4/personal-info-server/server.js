const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Personal Info Server</title>
      </head>
      <body>
        <h1>Benz Andrie P. Balbin</h1>
        <h3>BSIT 2-A</h3>
        <p>Hi! I am a BSIT student learning backend development with Node.js.</p>
        <hr />
        <h4>Programming Interests</h4>
        <ul>
          <li>Backend Web Development &amp; REST APIs</li>
          <li>Software Quality Assurance &amp; Testing</li>
          <li>Full-Stack Web Applications</li>
          <li>Databases &amp; Data Structures</li>
        </ul>
      </body>
    </html>
  `);
});

server.listen(4000, () => {
  console.log("Personal Info Server is running at http://localhost:4000");
});