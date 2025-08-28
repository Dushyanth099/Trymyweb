import express from "express";
import { signup, login } from "../controllers/UserControllers.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login); // optional for admin
// router.post("/form", form);
// router.get("/forms", forms);

export default router;
