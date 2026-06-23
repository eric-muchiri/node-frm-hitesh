import express from "express"

const app = express()

app.get("/", (req, res)=>{
    res.end("Hello from Express")
})

console.log(app)