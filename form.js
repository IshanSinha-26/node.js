const http = require('http');
const fs = require('fs');

http.createServer((req, resp) => {
    fs.readFile('html/form.html', 'utf-8', (err, data) => {
        if (err) {
            resp.writeHead(500, { 'Content-Type': 'text/plain' });
            resp.end("Error: File not found");
            return;
        }
        resp.writeHead(200, { 'Content-Type': 'text/html' });
        if (req.url == '/') {
            resp.write(data);
        }
        else if (req.url == '/submit') {
            resp.write("<h1>form submitted</h1>");
        }
        resp.end();
    });

    }).listen(3200);
// const { log } = require('console');
// const http = require('http');
// http.createServer((req, resp) => {
//     resp.writeHead(200, { 'Content-Type': 'text/html' });
//     console.log(req.url)
//     if (req.url == '/') {
//         resp.write(`
//      <form action="/submit" method="post">
//      <input type="text" placeholder="username">
//      <input type="text" placeholder="email">
//      <button>submit</button>
//      </form>`);
//     }
//     else if (req.url == '/submit') {
//         resp.write("<h1>form submitted</h1>");
//     }
//     resp.end();
// }).listen(4800);