
const WebSocket = require("ws")
const documentService = require("../services/documentService")

module.exports = function(wss){

    wss.on("connection",(ws)=>{

        ws.send(JSON.stringify({
            type:"init",
            content:documentService.get()
        }))

        ws.on("message",(message)=>{

            try{

                const data = JSON.parse(message)

                if(data.type==="edit"){

                    documentService.update(data.content)

                    broadcast(wss, ws, documentService.get())

                }

            }catch(err){
                console.error("Invalid message",err)
            }

        })

    })

}

function broadcast(wss, sender, content){

    wss.clients.forEach(client=>{

        if(client!==sender && client.readyState===WebSocket.OPEN){

            client.send(JSON.stringify({
                type:"update",
                content:content
            }))

        }

    })

}
