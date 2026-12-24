import http from 'node:http'

const PORT = 8000

const server = http.createServer((res,req)=>{
    res.end('Hello server')
})