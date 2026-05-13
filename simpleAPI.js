const http=require('http');
const userData=[
    {
        name:'Ishan',
        age:22,
        email:'ishan@test.com',
    },
    {
        name:'rishmi',
        age:20,
        email:'rishmi@test.com',
    },
    {
        name:'manas',
        age:22,
        email:'manas@test.com',
    }
]
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','application/json');
    resp.write(JSON.stringify(userData));
    resp.end();
}).listen(4000);
