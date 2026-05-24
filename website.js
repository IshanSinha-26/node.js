const http = require('http')
const fs = require('fs');
http.createServer((req, resp) => {
    let file="/index"; 
    if(req.url!="/"){
        file=req.url;
    }

    if (req.url != '/style.css') {
        fs.readFile("html"+file+".html", 'utf-8', (err, data) => {
            if (err) {
                resp.writeHead(404, { 'Content-Type': 'text/plain' });
                resp.end("Error: File not found");
                return false;
            }
            resp.write(data);
            resp.end();
        });
    } else if (req.url == '/style.css') {
        fs.readFile('html/style.css', 'utf-8', (err, data) => {
            if (err) {
                resp.writeHead(404, { 'Content-Type': 'text/plain' });
                resp.end("css file not found");
                return false
            }
            resp.writeHead(200, { 'Content-Type': 'text/css' });
            resp.write(data);
            resp.end();
        });
    }

}).listen(4800)
