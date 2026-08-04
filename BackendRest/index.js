const express = require("express")
const app = express();

const port = 8080;
const path = require("path")
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override")
uuidv4();
app.use(express.urlencoded({extended: true }))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))
app.use(methodOverride("_method"))

let posts = [
    {
        id: uuidv4(),
        username: "shivam",
        content: "i love shraddha"
    },
    {
        id: uuidv4(),
        username: "golu",
        content: "i love shivam"
    },
    {
        id: uuidv4(),
        username: "bhal",
        content: "bhal is gandu"
    }
]

app.get("/", (req,res) => {
    res.send("serving working well!")
})
app.get("/posts", (req,res) => {
    res.render("index.ejs",{posts})
})
app.get("/posts/new", (req,res) => {
    res.render("new.ejs")
})

app.post("/posts", (req,res) => {
    let {username,content} = req.body
    let id = uuidv4()
    posts.push({
        id,username,content
    })
    console.log(posts)
    res.redirect("/posts")
})

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;

    console.log("Requested ID:", id);

    let post = posts.find((p) => p.id === id);

    console.log("Found Post:", post);

    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req,res) => {
    let {id} = req.params
    let newContent = req.body.content
    let post = posts.find((p) => p.id === id);
    post.content = newContent
    res.redirect("/posts")
})

app.get("/posts/:id/edit", (req,res) => {
    let {id} = req.params
    let post = posts.find((p) => p.id === id)
    res.render("edit.ejs", {post})
})
app.delete("/posts/:id", (req,res) => {
    let {id} = req.params
    posts = posts.filter((p) => p.id !== id)
    res.redirect("/posts")
})
app.listen(port, () => {
    console.log("Listening on port : 8080");
})
