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

async function getBrands() {
  const { rows } = await pool.query("SELECT * FROM brands");
  return rows;
}

async function getTypes() {
  const { rows } = await pool.query("SELECT * FROM types");
  return rows;
}

module.exports = { getAllItems, insertItem, getBrands, getTypes };
