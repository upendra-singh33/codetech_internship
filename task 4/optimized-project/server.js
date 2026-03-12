
const express = require("express")
const http = require("http")
const path = require("path")
const WebSocket = require("ws")

const socketHandler = require("./websocket/socketHandler")

const app = express()
const server = http.createServer(app)
const wss = new WebSocket.Server({ server })

app.use(express.static(path.join(__dirname,"public")))

socketHandler(wss)

server.listen(3000,()=>{
    console.log("Optimized server running on http://localhost:3000")
})
