//requre http module
const http = require('http')

PORT = 8080;

const server = http.createServer((req,res)=>{
    if(req.method=='GET'){
    res.end("Hi welcome to Aaryan Server u hit a get request");
    console.log("request recieved from the client and its a get request")
    }else if(req.method=='POST'){
        res.end("POST response")
        console.log("request recieved from the client and its a post request")
    }else{
        res.end("Hi")
        console.log("request recieved from the client")
    }
});
server.listen(PORT,()=>{
    console.log("My server is up")
})