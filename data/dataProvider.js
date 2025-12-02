// data/dataProvider.js
const movies = require("./movies.json");
const users = require("./users.json");

function getAllMovies() {
  return movies;
}

function getMovieById(id) {
  return movies.find((m) => m.id === Number(id));
}

function findUser(username, password) {
  return users.find(
    (u) => u.username === username && u.password === password
  );
}

function getUserById(id) {
  return users.find((u) => u.id === Number(id));
}

module.exports = {
  getAllMovies,
  getMovieById,
  findUser,
  getUserById
};
