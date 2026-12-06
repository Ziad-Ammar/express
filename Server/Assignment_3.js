import express from "express";
import fs from "fs/promises";

const app = express();

app.use(express.json());

//! 1) Add User
app.post("/user", async (req, res) => {
  const { name, age, email } = req.body;

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  for (const id in users.users) {
    if (users.users[id].email === email) {
      return res.status(409).json({
        message: "Email already exists.",
      });
    }
  }

  let lastId = 0;
  for (const id in users.users) {
    if (Number(id) > lastId) {
      lastId = Number(id);
    }
  }

  const newId = lastId + 1;

  users.users[newId] = {
    id: newId,
    name,
    age,
    email,
  };

  await fs.writeFile("./users.json", JSON.stringify(users, null, 2));

  res.status(201).json({
    message: "User added successfully.",
  });
});

//! 2) Update User
app.patch("/user/:id", async (req, res) => {
  const id = req.params.id;
  const { name, age, email } = req.body;

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  if (!users.users[id]) {
    return res.status(404).json({
      message: "User ID not found.",
    });
  }

  let updatedField = "data";

  if (name !== undefined) {
    users.users[id].name = name;
    updatedField = "name";
  }

  if (age !== undefined) {
    users.users[id].age = age;
    updatedField = "age";
  }

  if (email !== undefined) {
    users.users[id].email = email;
    updatedField = "email";
  }

  await fs.writeFile("./users.json", JSON.stringify(users, null, 2));

  res.json({
    message: `User ${updatedField} updated successfully.`,
  });
});

//! 3) Delete User
app.delete(["/user", "/user/:id"], async (req, res) => {
  const id = req.params.id || (req.body && req.body.id);

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  if (!id || !users.users[id]) {
    return res.status(404).json({
      message: "User ID not found.",
    });
  }

  delete users.users[id];

  await fs.writeFile("./users.json", JSON.stringify(users, null, 2));

  res.json({
    message: "User deleted successfully.",
  });
});

//! 4) Get User By Name
app.get("/user/getByName", async (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.status(400).json({
      message: "name is required.",
    });
  }

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  for (const id in users.users) {
    if (users.users[id].name.toLowerCase() === name.toLowerCase()) {
      return res.json(users.users[id]);
    }
  }

  res.status(404).json({
    message: "User name not found.",
  });
});

//! 5) Get All Users
app.get("/user", async (req, res) => {
  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  res.json(Object.values(users.users));
});

//! 6) Filter Users By Minimum Age
app.get("/user/filter", async (req, res) => {
  const minAge = Number(req.query.minAge);

  if (!req.query.minAge) {
    return res.status(400).json({
      message: "Please enter a minimum age",
    });
  }

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  const filteredUsers = {};

  for (const id in users.users) {
    if (users.users[id].age >= minAge) {
      filteredUsers[id] = users.users[id];
    }
  }

  const result = Object.values(filteredUsers);

  if (result.length === 0) {
    return res.status(404).json({
      message: "no user found",
    });
  }

  res.json(result);
});

//! 7) Get User By ID
app.get("/user/:id", async (req, res) => {
  const id = req.params.id;

  const data = await fs.readFile("./users.json", "utf8");
  const users = JSON.parse(data);

  if (!users.users[id]) {
    return res.status(404).json({
      message: "User not found.",
    });
  }

  res.json(users.users[id]);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

//! Postman Collection:
//!  https://zyadammar120-9240108.postman.co/workspace/Zyad-Ammar's-Workspace~46581d1b-1cef-4833-84e5-4dad1b10645d/collection/60448072-5704a92f-5842-414f-b249-061b5e838859?action=share&creator=60448072
