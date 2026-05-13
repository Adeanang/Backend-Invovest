import express from 'express';
import { createPembicara, getPembicara } from '../controllers/pembicaraControlle';



const router = express.Router();

router.get('/', getPembicara);
router.post('/', createPembicara);//2.menyimpan data pembicara

export default router;