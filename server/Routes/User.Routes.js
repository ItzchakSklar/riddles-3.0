import { Router } from "express";
import { login,addNewUser } from "../controllers/user.controllers.js";

const router = Router();

// get name and password and return token amd role
router.post("/login",login) 

router.post("/register",addNewUser)

export default router;