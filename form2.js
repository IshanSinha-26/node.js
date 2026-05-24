const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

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
            let dataBody = [];
            req.on('data', (chunk) => {
                dataBody.push(chunk);
            });
            req.on('end', () => {
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = querystring.parse(rawData);
                let dataString= "My name is "+readableData.username+" and my email is "+readableData.email;
                console.log(dataString);
                fs.writeFileSync("text/"+readableData.username+".txt", dataString);
                console.log("file created successfully");
            })
            resp.write("<h1>form submitted</h1>");
        }
        resp.end();
    });

    }).listen(4800);