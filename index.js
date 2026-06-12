//  318.1.1: NodeJS Installation and Basics
// This file creates a basic Node HTTP server with multiple routes.

// Import Node's built-in http module.
// No npm install is needed for http.
const http = require("http");

// Server hostname and port.
const hostname = "127.0.0.1";
const port = 3000;

// Create the server.
const server = http.createServer((req, res) => {
  // Set response status to success.
  res.statusCode = 200;

  // Send HTML content to the browser.
  res.setHeader("Content-Type", "text/html");

  // Default/home route
  if (req.url === "/") {
    res.write("<h1 style='color: red'>Hello World!</h1>");
    res.write("<p>I wonder what else we can send...</p>");
    res.write("<p>This is the default route.</p>");
    res.end();
  }

  // Custom route 1
  else if (req.url === "/about") {
    res.write("<h1>About This App</h1>");
    res.write("<p>This app was created for GLAB 318.1.1.</p>");
    res.write("<p>It uses NodeJS and the built-in HTTP module.</p>");
    res.end();
  }

  // Custom route 2
  else if (req.url === "/student") {
    res.write("<h1>Student Page</h1>");
    res.write("<p>Name: Rakesh Kumar</p>");
    res.write("<p>Course: Per Scholas Software Engineering</p>");
    res.write("<p>Topic: NodeJS Basics</p>");
    res.end();
  }

  // Extra route
  else if (req.url === "/time") {
    const currentTime = new Date().toLocaleString();

    res.write("<h1>Current Server Time</h1>");
    res.write(`<p>${currentTime}</p>`);
    res.end();
  }

  // 404 route for unknown pages
  else {
    res.statusCode = 404;
    res.write("<h1>404 Page Not Found</h1>");
    res.write("<p>Please try /, /about, /student, or /time.</p>");
    res.end();
  }
});

// Start the server.
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});