const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("CampusCare Backend Berjalan!");
});

app.post("/api/chatbot", (req, res) => {
    const { message } = req.body;

    let kategori = "Lainnya";

    const text = message.toLowerCase();

    if (text.includes("wifi") || text.includes("internet")) {
        kategori = "Jaringan";
    } else if (text.includes("ac")) {
        kategori = "Fasilitas";
    } else if (text.includes("toilet")) {
        kategori = "Kebersihan";
    }

    const sql =
        "INSERT INTO pengaduan (kategori, isi_pengaduan) VALUES (?, ?)";

    db.query(sql, [kategori, message], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            kategori,
            response: `Pengaduan berhasil disimpan dengan kategori ${kategori}`
        });
    });
});

app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});