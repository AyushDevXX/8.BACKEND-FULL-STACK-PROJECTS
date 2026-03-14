const express = require('express')
const app = express()
const port = 3000
const bodyParser = require("body-parser");
const cors = require("cors");
const AuthRouter = require("./routes/AuthRouter");
const ProductRouter = require("./routes/ProductRouter");

require('dotenv').config();
require("./Models/db")     //mongodb connectionn banaane vaali file import kari hai yaha pe


app.use(bodyParser.json());
app.use(cors())

app.use("/auth",AuthRouter);
// '/products' path prefix hai. Yeh indicate karta hai ki ProductRouter middleware function sirf /products path se shuru hone wale routes ke liye execute hoga
app.use("/products",ProductRouter);


app.get('/ping', (req, res) => {
  res.send('pong')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

