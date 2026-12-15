const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>Home Page</h1>
      <p>Welcome to my Node.js HTTP Server.</p>
      <ul>
        <li><a href="/profile">Profile</a></li>
        <li><a href="/courses">Courses</a></li>
      </ul>
    `);
  } else if (req.url === "/profile") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>Student Profile</h1>
      <p><strong>Full Name:</strong> Benz Andrie P. Balbin</p>
      <p><strong>Year &amp; Section:</strong> BSIT 2-A</p>
      <p><strong>Favorite Programming Language:</strong> JavaScript</p>
    `);
  } else if (req.url === "/courses") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>IT Courses</h1>
      <ul>
        <li>Integrative Programming and Technologies</li>
        <li>Web Development</li>
        <li>Database Management Systems</li>
        <li>Object-Oriented Programming</li>
      </ul>
    `);
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(`
      <h1>404 Not Found</h1>
      <p>The requested route does not exist.</p>
    `);
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});