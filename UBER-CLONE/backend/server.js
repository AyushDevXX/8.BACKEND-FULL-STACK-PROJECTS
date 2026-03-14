import { app } from "./app.js";
import http from "http"

const port = process.env.PORT || 4000

const server = http.createServer(app)


server.listen(port, ()=>{
    console.log(`server is running on the port ${port}`);
})