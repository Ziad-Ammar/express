// import http from "http";
// import fs from "fs";

// const server = http.createServer((req, res) => {
//   res.setHeader("Content-Type", "application/json");
//   let users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
//   let parts = req.url.split("/");
//   let id = Number(parts[2]);

//   //! add user
//   if (req.method == "POST" && req.url == "/user") {
//     let body = "";
//     req.on("data", (c) => {
//       body += c;
//     });
//     req.on("end", () => {
//       let user = JSON.parse(body);
//       for (let i = 0; i < users.length; i++) {
//         if (users[i].email == user.email) {
//           res.statusCode = 409;
//           return res.end(JSON.stringify({ message: "Email already exists." }));
//         }
//       }
//       if (users.length == 0) {
//         user.id = 1;
//       } else {
//         user.id = users[users.length - 1].id + 1;
//       }
//       users.push(user);
//       fs.writeFileSync("users.json", JSON.stringify(users));
//       res.statusCode = 201;
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//   }

//   //! update user
//   else if (req.method == "PATCH" && parts[1] == "user" && parts[2]) {
//     let body = "";
//     req.on("data", (c) => {
//       body += c;
//     });
//     req.on("end", () => {
//       let data = JSON.parse(body);
//       for (let i = 0; i < users.length; i++) {
//         if (users[i].id == id) {
//           let msg = "User";
//           if (data.name) {
//             users[i].name = data.name;
//             msg += " name";
//           }
//           if (data.age) {
//             users[i].age = data.age;
//             msg += " age";
//           }
//           if (data.email) {
//             users[i].email = data.email;
//             msg += " email";
//           }
//           fs.writeFileSync("users.json", JSON.stringify(users));
//           return res.end(
//             JSON.stringify({ message: msg + " updated successfully." }),
//           );
//         }
//       }
//       res.statusCode = 404;
//       res.end(JSON.stringify({ message: "User ID not found." }));
//     });
//   }

//   //! delete user
//   else if (req.method == "DELETE" && parts[1] == "user" && parts[2]) {
//     for (let i = 0; i < users.length; i++) {
//       if (users[i].id == id) {
//         users.splice(i, 1);
//         fs.writeFileSync("users.json", JSON.stringify(users));
//         return res.end(
//           JSON.stringify({ message: "User deleted successfully." }),
//         );
//       }
//     }
//     res.statusCode = 404;
//     res.end(JSON.stringify({ message: "User ID not found." }));
//   }

//   //! get all users
//   else if (req.method == "GET" && req.url == "/user") {
//     res.end(JSON.stringify(users));
//   }

//   //! get user by id
//   else if (req.method == "GET" && parts[1] == "user" && parts[2]) {
//     for (let i = 0; i < users.length; i++) {
//       if (users[i].id == id) {
//         return res.end(JSON.stringify(users[i]));
//       }
//     }
//     res.statusCode = 404;
//     res.end(JSON.stringify({ message: "User not found." }));
//   } else {
//     res.statusCode = 404;
//     res.end(JSON.stringify({ message: "Route not found." }));
//   }
// });

// server.listen(3000, () => {
//   console.log("Server is running");
// });

// //! Postman Collection
// /*
// https://zyadammar120-9240108.postman.co/workspace/Zyad-Ammar's-Workspace~46581d1b-1cef-4833-84e5-4dad1b10645d/collection/60448072-5704a92f-5842-414f-b249-061b5e838859?action=share&creator=60448072
// */
