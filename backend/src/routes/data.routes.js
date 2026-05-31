import express from 'express';
import {addEntry, updateEntry, deleteEntry} from "../controllers/data.controller.js"
import authUser from '../middleware/auth.middleWare.js';

const router=express.Router();

router.post('/add', authUser, addEntry)

router.put('/update/:id', authUser, updateEntry)

router.delete('/delete/:id', authUser, deleteEntry)

export default router

