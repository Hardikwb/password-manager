import express from 'express';
import {registerUser,loginUser,getUserProfile,logout} from "../controllers/user.controller.js"
import authUser from '../middleware/auth.middleWare.js';

const router=express.Router();

router.post('/register', registerUser)

router.post('/login', loginUser)


router.get('/profile',authUser,getUserProfile)
router.get('/logout', authUser,logout)

export default router
