import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const USERS = [
  { email: "operezd3@miumg.edu.gt", password: "perez123" },
  { email: "obady@miumg.edu.gt", password: "obady123" }
];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = USERS.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ success: false, message: "Tus credenciales son incorrectas" });
  }

  const token = "fake-token-" + Math.random().toString(36).substring(2, 8);

  res.json({
    success: true,
    message: "Login exitoso",
    token
  });
});

app.listen(3000, () => console.log("API corriendo en http://localhost:3000"));