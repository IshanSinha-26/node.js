const http= require('http');
http.createServer((req,resp)=>{
    resp.write("welcome to node js, My name is Ishan");
    resp.end();
}).listen(4800);