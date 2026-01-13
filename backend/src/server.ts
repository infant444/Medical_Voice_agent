import dorenv from 'dotenv';
dorenv.config();
import express from 'express';
import cors from 'cors';
import http from "http";
import WebSocket, { WebSocketServer } from "ws";
import cookieParser from "cookie-parser";
import authRouter from './router/auth.route';
import AgentRouter from './router/agent.route';
import { errorHandler } from './middleware/error.middleware';

const app=express();
const server = http.createServer(app);
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    credentials:true,
    origin:["http://localhost:3000"]
}));

// Attach WebSocket server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws: WebSocket) => {
  console.log("Client connected");

  ws.on("message", (data: WebSocket.RawData) => {
    if (typeof data === "string") {
      const msg = JSON.parse(data);
      console.log("Control:", msg);
    } else {
      console.log("Audio chunk size:", data);
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});
app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Hello Welcome to my site ,I will sure to you will enjoy in out site because the lot of events is add to the site and get great experience and get afford able price to get on it" 
    })
})

app.use("/api/auth",authRouter);
app.use("/api/agent", AgentRouter);
app.use(errorHandler);


const port=process.env.PORT || 5000;
server.listen(port,()=>{
    console.log("serve on http://localhost:"+port);
    
})