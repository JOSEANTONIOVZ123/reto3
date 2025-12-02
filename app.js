// app.js
const express = require("express");
const path = require("path");
const session = require("express-session");
const indexRouter = require("./routes/index");

const app = express();

// Motor de vistas
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Parseo de formularios
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Sesión
app.use(
  session({
    secret: "telmocines-supersecreto",
    resave: false,
    saveUninitialized: false
  })
);

// Rutas
app.use("/", indexRouter);

// Arranque (Render / local)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor escuchando en http://localhost:" + PORT);
});
