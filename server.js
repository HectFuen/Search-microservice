const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

// Search sticky notes by keyword
app.post("/search", (req, res) => {
    const { keyword, notes } = req.body;

    // Validate the request
    if (typeof keyword !== "string" || !Array.isArray(notes)) {
        return res.status(400).json({
            error: "A keyword and an array of notes are required."
        });
    }

    const searchTerm = keyword.trim().toLowerCase();

    // Find notes with matching titles or descriptions
    const results = notes.filter(note => {
        const title = (note.title || "").toLowerCase();
        const description = (note.description || "").toLowerCase();

        return title.includes(searchTerm) ||
            description.includes(searchTerm);
    });

    // Return matching notes
    res.status(200).json({
        results: results,
        count: results.length
    });
});

// Start the microservice
app.listen(PORT, "127.0.0.1", () => {
    console.log(`Search microservice running on port ${PORT}`);
});