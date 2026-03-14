const express = require('express');
const ensureAuthenticated = require('../Middlewares/Auth');
const router = express.Router();

router.get("/", ensureAuthenticated,(req, res) => {
    console.log("---logged user detail---", req.user);
    res.status(200).json([
        {
            name: "mobile",
            price: 1000
        },
        {
            name: "tv",
            price: 20000         
        }
    ])
})
module.exports = router;