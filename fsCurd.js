const fs= require('fs');
const operation = process.argv[2];
if(operation =='write'){
    const name = process.argv[3];
    const content= process.argv[4];
    console.log(operation, name, content)
    fs.writeFileSync("files/"+name+".txt", content);
}
//fs.writeFileSync("files/rishmi.txt", "welcome to node js, My name is rishmi");
// fs.unlinkSync("files/ishan.txt");
//fs.appendFileSync("files/rishmi.txt","and I am a student of KIIT University");