
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 7000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "index.html"));
});

// About page
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "about.html"));
});

// Contact page
app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "contact.html"));
});

// Handle invalid routes
app.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>");
});

// Start server
app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});