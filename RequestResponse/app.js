const http = require('http');

const server = http.createServer((req, res) =>{
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><title> my first page </title></head>');
    res.write('<body><h1> i dont know what the hell i am doing</h1></body>');
    res.write('</html>')
    res.end();
});

const port = 3000;
server.listen(port, () =>{
    console.log(`Server running on address http://localhost:${port}`);
});