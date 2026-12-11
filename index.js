const express = require("express");
const app = express();
const path = require("path");
const { v4 : uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use (express.urlencoded({ extended: true }));//use to parse incoming request bodies in a middleware before your handlers, available under the req.body property
app.use(methodOverride('_method'));

app.set("view engine", "ejs");//use to set view engine to ejs for rendering templates
app.set("views", path.join(__dirname, "views"));//use to set the views directory for ejs templates

app.use(express.static(path.join(__dirname, "public")));//use to serve static files like css, js, images etc.

const port = 8080;

let posts = [
    {
        id: uuidv4(),
        username: "Batman",
        content: "I am vengeance, I am the night, I am Batman." 
    },
    {
        id: uuidv4(),
        username: "Itachi",
        content:  "Those who forgive themselves, and are able to accept their true nature"
    },
    {
        id: uuidv4(),
        username: "Goku",
        content: "I will not let you destroy my world!"
    },
];

//index route
app.get("/posts", (req,res)=>{
    res.render("index.ejs", {posts});
});

//create route
app.get("/posts/new", (req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id,username, content,});
    res.redirect("/posts");
});

//view route
app.get("/posts/:id", (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("show.ejs",{post});
});

//patch route
app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => p.id === id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");

});

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs",{post});
});

//delete route
app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
});
app.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
});