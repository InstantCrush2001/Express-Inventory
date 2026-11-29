const pool = require("./pool");

async function getAllItems() {
  const { rows } = await pool.query("SELECT * FROM tools");
  return rows;
}

async function insertItem(name, brand, type) {
  await pool.query(
    "INSERT INTO tools (item, brand, type) VALUES ($1, $2, $3)",
    [name, brand, type],
  );
}

async function getItem(id) {
  const { rows } = await pool.query("SELECT * FROM tools WHERE id = $1", [id]);
  return rows[0];
}

async function getBrands() {
  const { rows } = await pool.query("SELECT * FROM brands");
  return rows;
}

async function getTypes() {
  const { rows } = await pool.query("SELECT * FROM types");
  return rows;
}

async function updateItem(id, item, brand, type) {
  await pool.query(
    "UPDATE tools SET item = $1, brand = $2, type = $3 WHERE id = $4",
    [item, brand, type, id],
  );
}

async function deleteItem(id) {
  await pool.query("DELETE FROM tools WHERE id = $1", [id]);
}

module.exports = {
  getAllItems,
  insertItem,
  getBrands,
  getTypes,
  getItem,
  updateItem,
  deleteItem,
};
