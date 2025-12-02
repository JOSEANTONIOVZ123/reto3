// routes/index.js
const express = require("express");
const router = express.Router();
const dataProvider = require("../data/dataProvider");

// Middleware para proteger rutas
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect("/login");
}

// Página de inicio -> redirige según login
router.get("/", (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect("/peliculas");
  } else {
    res.redirect("/login");
  }
});

// Login (GET)
router.get("/login", (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect("/peliculas");
  }
  res.render("login", { error: null });
});

// Login (POST)
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = dataProvider.findUser(username, password);

  if (!user) {
    return res.render("login", {
      error: "Usuario o contraseña incorrectos"
    });
  }

  req.session.userId = user.id;
  res.redirect("/peliculas");
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

// Listado de películas del usuario autenticado
router.get("/peliculas", requireAuth, (req, res) => {
  const user = dataProvider.getUserById(req.session.userId);
  const allMovies = dataProvider.getAllMovies();

  // Películas a las que tiene acceso el usuario (según sus copias)
  const userMovieIds = [...new Set(user.copies.map((c) => c.movieId))];
  const userMovies = allMovies.filter((m) => userMovieIds.includes(m.id));

  res.render("peliculas", {
    user,
    movies: userMovies
  });
});

// Detalle de película + copias del usuario de esa película
router.get("/copia/:id", requireAuth, (req, res) => {
  const movieId = req.params.id;
  const movie = dataProvider.getMovieById(movieId);

  if (!movie) {
    return res.status(404).send("Película no encontrada");
  }

  const user = dataProvider.getUserById(req.session.userId);

  const userCopies = user.copies.filter(
    (c) => c.movieId === Number(movieId)
  );

  res.render("detalle", {
    user,
    movie,
    copies: userCopies
  });
});

module.exports = router;
