import express from "express";

const app = express();
const port = 3000;

// Set EJS
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
  const books = [
    { title: "Harry Potter", color: "#ff6b6b" },
    { title: "Atomic Habits", color: "#4ecdc4" },
    { title: "Rich Dad Poor Dad", color: "#ffa502" },
    { title: "The Alchemist", color: "#2ed573" }
  ];

  res.render("home", { books });
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});