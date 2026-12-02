const pool = require("./pool");

// QUERIES ITEMS
async function getAllItems() {
  const { rows } = await pool.query("SELECT * FROM tools ORDER BY id");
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

async function updateItem(id, item, brand, type) {
  await pool.query(
    "UPDATE tools SET item = $1, brand = $2, type = $3 WHERE id = $4",
    [item, brand, type, id],
  );
}

async function deleteItem(id) {
  await pool.query("DELETE FROM tools WHERE id = $1", [id]);
}

// QUERIES BRANDS
async function getBrands() {
  const { rows } = await pool.query("SELECT * FROM brands");
  return rows;
}

async function getBrand(id) {
  const { rows } = await pool.query("SELECT * FROM brands WHERE id = $1", [id]);
  return rows[0];
}

async function insertBrand(name) {
  await pool.query("INSERT INTO brands (name) VALUES ($1)", [name]);
}

async function updateBrand(id, name) {
  const { rows } = await pool.query("SELECT * FROM brands WHERE id = $1", [id]);
  const prevName = rows[0].name;
  await pool.query("UPDATE brands SET name = $1 WHERE id = $2", [name, id]);

  await pool.query("UPDATE tools SET brand = $1 WHERE brand = $2", [
    name,
    prevName,
  ]);
}

async function deleteBrandItem(id) {
  const { rows } = await pool.query("SELECT name FROM brands WHERE id = $1", [
    id,
  ]);
  const name = rows[0].name;
  await pool.query("UPDATE tools SET brand = 'Sin marca' WHERE brand = $1", [
    name,
  ]);
  await pool.query("DELETE FROM brands WHERE id = $1", [id]);
}

// QUERIES TYPES
async function getTypes() {
  const { rows } = await pool.query("SELECT * FROM types");
  return rows;
}

async function getType(id) {
  const { rows } = await pool.query("SELECT * FROM types WHERE id = $1", [id]);
  return rows[0];
}

async function insertType(name) {
  await pool.query("INSERT INTO types (name) VALUES ($1)", [name]);
}

async function updateType(id, name) {
  const { rows } = await pool.query("SELECT * FROM types WHERE id = $1", [id]);
  const prevName = rows[0].name;
  await pool.query("UPDATE types SET name = $1 WHERE id = $2", [name, id]);

  await pool.query("UPDATE tools SET type = $1 WHERE type = $2", [
    name,
    prevName,
  ]);
}

async function deleteTypeItem(id) {
  const { rows } = await pool.query("SELECT name FROM types WHERE id = $1", [
    id,
  ]);
  const name = rows[0].name;
  await pool.query("UPDATE tools SET type = 'Sin tipo' WHERE type = $1", [
    name,
  ]);
  await pool.query("DELETE FROM types WHERE id = $1", [id]);
}

module.exports = {
  getAllItems,
  insertItem,
  getBrands,
  getTypes,
  getItem,
  updateItem,
  deleteItem,
  getBrand,
  insertBrand,
  updateBrand,
  deleteBrandItem,
  getType,
  insertType,
  deleteTypeItem,
  updateType,
};
