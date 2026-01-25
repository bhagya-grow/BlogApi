import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "http://localhost:4000";

app.use(express.static("public"));

// Set up EJS as the view engine
app.set("view engine", "ejs");
app.set("views", "./view");

// Serve static files (CSS, etc.)
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Route to render the main page
app.get("/",async (req,res)=>{
    try{
        const resData = await axios.get(`${API_URL}/posts`);
        console.log(resData);
        res.render("index",{posts: resData.data});
    }
    catch(error){
        res.status(500).render("error", { message: "Error fetching posts" });
    }
});
//creating a new post route
app.get("/new",(req,res)=>{
    res.render("modfiy",{heading:"New Post", submit: "Create Post" } );
})

app.post("/api/posts",async(req,res)=>{
    try{
        const resData = await axios.post(`${API_URL}/posts`,req.body);
        console.log(resData.data);
        res.redirect("/");
    }
    catch(error){
        res.status(500).render("error", { message: "Error creating post" });

    }
})
// Editing an exsisting post route
app.get("/edit/:id",async(req,res)=>{
    try {
        const dataToEdit = await axios.get(`${API_URL}/posts/${req.params.id}`);
        res.render("modfiy",{
            heading: "Edit Post",
            submit: "Update Post",
            post: dataToEdit.data
        });
    } catch (error) {
         res.status(500).render("error", { errorMessage: "Error Editing post" });
    }
});
app.post("/api/posts/:id",async(req,res)=>{
    try {
        await axios.patch(`${API_URL}/posts/${req.params.id}`,req.body);
        res.redirect("/");
    } catch (error) {
        res.status(500).render("error", { errorMessage: "Error updating post" });
    }
});
app.get("/api/posts/delete/:id",async(req,res)=>{
    try {
        await axios.delete(`${API_URL}/posts/${req.params.id}`);
        res.redirect("/");
    } catch (error) {
        res.status(500).render("error", { errorMessage: "Error deleting post" });
        
    }
});
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});