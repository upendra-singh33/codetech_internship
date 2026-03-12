
const express = require("express")
const http = require("http")
const WebSocket = require("ws")
const path = require("path")

const app = express()
const server = http.createServer(app)
const wss = new WebSocket.Server({ server })

let doc = ""

app.use(express.static(path.join(__dirname,"public")))

wss.on("connection", function(ws){

    ws.send(JSON.stringify({
        type:"init",
        content:doc
    }))

    ws.on("message", function(message){

        let data = JSON.parse(message)

        if(data.type==="edit"){
            doc = data.content

            wss.clients.forEach(function(client){
                if(client.readyState === WebSocket.OPEN){
                    client.send(JSON.stringify({
                        type:"update",
                        content:doc
                    }))
                }
            })
        }

    })

})

server.listen(3000,function(){
    console.log("server running")
})
