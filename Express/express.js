const express = require("express");

const app = express();

let port = 3000;

app.listen(port, () => {
    console.log(`app is listening at port ${port}`);
})


// app.get("/", (req, res) => {
//     res.send("you contacted the root path");
// })
// app.get("/home", (req, res) => {
//     res.send("you contacted the home path");
// })
// app.get("/search", (req, res) => {
//     res.send("you contacted the search path");
// })
// app.get("/:username/:id", (req, res) => {
//     let {username,id} = req.params;
//     res.send(`welcome to the page of @${username}`);
// })
// app.use((req, res) => {
//     res.status(404).send("fuck");
// })
// app.use((req, res) => {
//     console.log("request received");
//     res.send({
//         name: "shivam",
//         age: 14
//     });
// }); 

app.get("/search", (req, res) => {
    let { q } = req.query;
    res.send(`<h1>search result: ${q}</h1>`); 
});
