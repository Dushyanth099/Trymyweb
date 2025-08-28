import User from "../models/User.js";
import Form from "../models/Form.js";
import bcrypt from "bcryptjs";

// Signup
export const signup = async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword, role });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login
export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    res.json({ message: "Login success", role: user.role, userId: user._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create form (only for users)
// export const form = async (req, res) => {
//   const { title, description, userId } = req.body;
//   try {
//     const newForm = new Form({ title, description, createdBy: userId });
//     await newForm.save();
//     res.status(201).json({ message: "Form created successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// Get all forms (only for admin)
// export const forms = async (req, res) => {
//   try {
//     const forms = await Form.find().populate("createdBy", "username");
//     res.json(forms);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
