const express = require("express");
const app = express();
const ExpressError = require("./ExpressError"); 

// app.use((req,res,next) => {
//     console.log(" hi, i am a middleware");
//     next();
// })
// app.use((req,res,next) => {
//     console.log(" hi, i am second middleware");
//     next();
// })

// app.use((req,res,next) => {
//     req.time = new Date(Date.now()).toString();
//     console.log(req.method,req.hostname,req.path,req.time);
//     next();
// })

const check = (req,res,next) => {
    let {token} = req.query;
    if(token === "giveaccess") {
        next();
    }
    throw new ExpressError(401,"ACCESSS DENIED")
};
// app.use("/api", (req,res,next) => {
//     let {token} = req.query;
//     if(token === "giveaccess") {
//         next();
//     }
//     res.send("ACCESSS DENIED")
// })
app.get("/api", check,(req,res) => {
    res.send("data");
})
// app.get("/api", (req,res) => {
//     res.send("data");
// })
app.get("/" ,(req,res) => {
    res.send("hi i am a root");
})

app.get("/random", (req,res) => {
    res.send("ths is a random page")
})

app.get("/err", (req,res) => {
    abcd=abcd;
})

app.use((err, req,res, next) => {
    let {status, message} = err;
    res.status(status).send(message);
})
app.listen(8000, () => {
    console.log("server listening to port 8080");
})