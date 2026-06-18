import db from "../db/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(
      sql,
      [name, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.status(201).json({
          message: "User Registered Successfully",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};


  export const login = (req, res) => {
    try {
      const { email, password} = req.body;

      const sql = "SELECT * FROM users WHERE email = ?";

      db.query(sql, [email], async (err, result) => {
        if (err) {
          return res.status(500).json(err);
        }

        if (result.length === 0) {
          return res.status(404).json({
            message: "User Not Found",  
          });
        }

        const user = result[0];
        
  console.log("Entered Password:", password);
  console.log("DB Password:", user.password);

        const isMatch = await bcrypt.compare(
          password,
          user.password
        );

       console.log("Password Match:", isMatch);

if (!isMatch) {
  return res.status(401).json({
    message: "Invalid Credentials",
  });
}

console.log("Creating Token...");

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
          role: user.role,
      },
      "secretkey",
      {
        expiresIn: "7d"
      }
    );
    console.log("Token Created");

    res.status(200).json({
      message: "Login Successful",
      token,
      user:{
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

      });
    } catch (error) {
      res.status(500).json(error);
    }
    
  }