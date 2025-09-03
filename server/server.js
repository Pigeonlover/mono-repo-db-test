//

//import express and cors
import express from "express"; //ES6 syntax
import cors from "cors";
import { db } from "./dbConnection.js"; //import the pool

//initialiase express
const app = express();
//use express and cors
app.use(cors());
app.use(express.json()); //use JSON to manipulate data

//set up a port
const PORT = 8080;
app.listen(PORT, function () {
  console.info(` Server is running in port ${PORT}`);
});

//set up a root route
//TODO: Read data in this route
app.get("/", function (req, res) {
  res.json({ message: "Welcome to the server. GET comfy" });
});

//TODO: I want to READ all the data from the staff table
// http://localhost:8080/staff --> endpoint, params
app.get("/pigeons", async function (req, res) {
  //we need to query our database here
  const query = await db.query(`SELECT * FROM pigeons;`);
  console.log(query);
  //parse data into JSON and wrangle data
  res.json(query.rows);
});

//TODO: I want to READ all the names from the staff table

app.get("/pigeons-breeds", async function (req, res) {
  const query = await db.query(`SELECT breed FROM pigeons;`);
  res.json(query.rows);
});

//
//
//

// TODO: create (POST) new data in the database

app.post("/add-pigeon", (req, res) => {
  // We need an element to store the data coming from the client
  const newPigeon = req.body; // body is the 'container' for what is coming from the client
  // Then, a database query
  // In our sql queries we can have placeholder params that we will replace with the actual values when the client send them
  const query = db.query(
    `INSERT INTO pigeons (breed, colour, type) VALUES ($1, $2, $3)`,
    [
      newPigeon.formValues.breed,
      newPigeon.formValues.colour,
      newPigeon.formValues.type,
    ]
  );
  res.json("Data sent", query);
});

// TODO

app.get("/pigeons-fancy", async (req, res) => {
  // Query the db
  const query = await db.query(
    `SELECT breed, colour, type FROM pigeons WHERE type = $1`,
    [
      // Do NOT add values directly here for security risks. This is for demo purposes
      "Fancy",
    ]
  );
  res.json(query.rows);
});
