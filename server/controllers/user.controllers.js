import {
  ChackIfuserExistServices,
  gatUserServices,
  addNewUserServices,
} from "../services/users.services.js";

// Given email and password and return token amd role
export async function login(req, res) {
  console.log("post login");
  try {
    const { useremail, password } = req.body;
    const user = await gatUserServices(useremail);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    if (user.password == password) {
      const token = jwt.sign(
        { username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
      res.json({ token, role: user.role, username: user.username });
    } else {
      return res.status(401).json({ error: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).send(false);
  }
}

// add user
export async function addNewUser(req, res) {
  try {
    const { fullName, email, password, role } = req.body;
    if (!fullName || !email || !password || !role) {
      res.status(400).send("Invalid input");
    }
    const id = await addNewUserServices(fullName, email, password, role);
    if (id != -1) {
      res.status(200).send(`${fullName} added succefuly`);
    } else {
      res.status(500).send(`Failed to add ${fullName} to database`);
    }
  } catch (err) {
    console.error("Error adding user:", err);
    res.status(500).send("Server error");
  }
}

// not used
export async function ChackIfUserExist(req, res) {
  try {
    const result = await ChackIfuserExistServices(req.body.name);
    console.log("sendin chack user: ", result);
    res.send(result);
  } catch (error) {
    res.status(500).send(false);
  }
}

// not used
export async function getUser(req, res) {
  const username = req.params.username;
  const user = await getUserServices(username);
  console.log("sending data user: ", user);
  res.json(user);
}
