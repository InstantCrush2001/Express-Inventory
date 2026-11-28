require("dotenv").config();
const { Client } = require("pg");

const SQL_tools = ` 
CREATE TABLE IF NOT EXISTS tools (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    item VARCHAR (255),
    brand VARCHAR (255),
    type VARCHAR (255),
    img_url VARCHAR (500)
);

INSERT INTO tools (item, brand, type)
VALUES
    ('Taladro', 'bosch', 'electrico'),
    ('Desarmador', 'Sin marca', 'mecanico'),
    ('Soplador de hojas', 'husky', 'electrico');

`;

const SQL_brands = `
CREATE TABLE IF NOT EXISTS brands (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR (255)
);

INSERT INTO brands (name)
VALUES
    ('Bosch'),
    ('Husky'),
    ('Klein Tools'),
    ('Ryobi'),
    ('Sin marca');
`;

const SQL_types = `
CREATE TABLE IF NOT EXISTS types (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR (255),
    img_url VARCHAR (500)
);

INSERT INTO types (name)
VALUES
    ('electrico'),
    ('mecanico'),
    ('inductivo');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  // await client.query(SQL_brands);
  await client.query(SQL_types);
  await client.end();
  console.log("done");
}

main();
