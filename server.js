require("dotenv").config();

const express = require("express");
const cors = require("cors");

const uploadRoute = require("./routes/upload");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/upload", uploadRoute);

app.listen(process.env.PORT || 3000, () => {
    console.log("Servidor iniciado.");
});