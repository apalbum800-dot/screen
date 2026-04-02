const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

let parent = null;
let child = null;

wss.on('connection', (ws) => {

    ws.on('message', (msg) => {

        const data = JSON.parse(msg);

        if (data.type === "parent") {
            parent = ws;
            console.log("Parent connected");
        }

        if (data.type === "child") {
            child = ws;
            console.log("Child connected");
        }

        if (data.type === "screen") {
            if (parent) {
                parent.send(JSON.stringify({
                    type: "screen",
                    image: data.image
                }));
            }
        }
    });
});