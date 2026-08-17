import express from 'express'
import {createServer} from 'http'
import { Server } from 'socket.io'
import {YSocketIO} from 'y-socket.io/dist/server'

const app = express();
const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
})

const ySocket = new YSocketIO(io);
ySocket.initialize();

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Hello World",
        success: true
    })
});

app.get('/health', (req, res) => {
    res.status(200).json({
        message: "Server is healthy",
        success: true
    })
});

server.listen(3000, ()=> {
    console.log("Server is listening on port 3000");
})