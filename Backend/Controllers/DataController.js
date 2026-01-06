
const { log } = require('../Utils/logHelper.js');

const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

const names = ["sam", "tom", "ben"]

setInterval(() => {
    const value = Math.floor(Math.random() * names.length)
    const random = names[value];
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ value: random }));
        }
    });

    log(random);
}, 2000)





