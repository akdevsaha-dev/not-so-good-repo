import express from "express"

const app = express()

app.get("/update-user", (req, res)=>{
    user = req.body;
    console.log(user updated);
})
