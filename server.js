const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000; // Render pakai PORT environment

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("./akun.db");

// contoh endpoint ambil akun
app.get("/api/accounts", (req, res) => {
  db.all("SELECT * FROM akun", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// contoh tambah akun
app.post("/api/accounts", (req, res) => {
  const { game, username, harga, deskripsi, foto } = req.body;
  db.run(
    `INSERT INTO akun (game, username, harga, deskripsi, foto) VALUES (?, ?, ?, ?, ?)`,
    [game, username, harga, deskripsi, foto],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
