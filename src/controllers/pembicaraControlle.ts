import { Request, Response } from "express";
import { Pembicara } from "../types/pembicara";

let pembicara: Pembicara[] = [];


//1.menampilkann data pembicara
export const getPembicara = (req: Request, res: Response) => {
    res.json(pembicara);
};

//2.menyimpan data pembicara
export const createPembicara = (req: Request, res: Response) => {
    const {name, role, foto } = req.body;
        
            // Validasi input
            if (!name || !role || !foto) {
                return res.status(400).json({ message: "Semua field harus diisi" });
            }
        
            //jika validasi berhasil, buat event baru
           const newpembicara: Pembicara = {
                id:Date.now(),
                name : name,
                role : role,
                foto : foto
            };
            //jika sudah disusun simpan ke array atau database
            pembicara.push(newpembicara);
            //jika data berhasil disimpan
            res.status(200).json({ message: "Pembicara berhasil dibuat", pembicara: newpembicara });
           
        
};

//3.menampilkan data pembicara berdasarkan id
export const showPembicara = (req: Request, res: Response) => {};

//4.mengupdate pembicara berdasarkan id
export const updatePembicara = (req: Request, res: Response) => {};


//5.menghapus pembicara berdasarkan id
export const deletePembicara = (req: Request, res: Response) => {};