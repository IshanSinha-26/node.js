const http= require('http');
const arg=process.argv;
const port=arg[2] 
http.createServer((req,resp)=>{
    resp.write("welcome to node js, My name is Ishan");
    resp.end();
}).listen(port);



