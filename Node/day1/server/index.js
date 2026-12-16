import { log } from 'console';
import http from 'http'

const port = 3000
const app = http.createServer()
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
    console.log(`welcome to node.js`);
    
})