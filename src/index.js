import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
dotenv.config();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
if (!supabaseUrl || !supabaseKey) {
    throw new Error("missing supabase env variables in the .env file");
}
const supabase = createClient(supabaseUrl, supabaseKey);
const app = express();
const PORT = process.env.PORT || 5000;
// Middlewares
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse incoming JSON requests
// Routes
app.get("/api/projects", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("portfolio-projects")
            .select("*")
            .order("created_at", { ascending: false });
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(200).json(data);
    }
    catch (err) {
        return res
            .status(500)
            .json({ error: "Server error occurred while fetching the data." });
    }
});
/*   */
app.post("/api/projects", async (req, res) => {
    const { title, desc, img, tags, code, live } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required." });
    }
    try {
        const { data, error } = await supabase
            .from("portfolio-projects")
            .insert([
            {
                title,
                desc,
                img,
                tags: tags || [],
                code,
                live,
            },
        ])
            .select();
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        return res
            .status(201)
            .json({ message: "Project successfully created!", project: data[0] });
    }
    catch (err) {
        return res
            .status(500)
            .json({ error: "Server error occurred while saving the project." });
    }
});
app.delete("/api/projects/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from("portfolio-projects")
            .delete()
            .eq("id", id);
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(200).json({ message: "Project successfully deleted." });
    }
    catch (err) {
        return res
            .status(500)
            .json({ error: "Server error occurred while deleting the project." });
    }
});
// start the server
app.listen(PORT, () => {
    console.log(`The server is running at http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map