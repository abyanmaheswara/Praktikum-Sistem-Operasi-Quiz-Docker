const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hot-Reload berhasil! Perubahan langsung terlihat");
});

app.get("/about", (req, res) => {
  res.send("Halaman About - Ini adalah halaman about web kita");
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
