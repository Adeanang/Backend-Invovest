import express from 'express';
import { createCategory, getCategories } from '../controllers/categoriesController';



const router = express.Router();

router.get('/', getCategories);
router.post('/', createCategory);//2.menyimpan data category

export default router;