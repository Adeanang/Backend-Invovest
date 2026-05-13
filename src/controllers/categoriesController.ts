import { Request, Response } from "express";
import { Category } from "../types/category";

let categories: Category[] = [];


//1.menampilkann data category
export const getCategories = (req: Request, res: Response) => {
    res.json(categories);
};
//2.menyimpan data category
export const createCategory = (req: Request, res: Response) => {
    const {name } = req.body;
    
        // Validasi input
        if (!name) {
            return res.status(400).json({ message: "Nama category harus diisi" });
        }
    
        //jika validasi berhasil, buat event baru
       const newCategory: Category = {
            id:Date.now(),
            name : name,
        };
        //jika sudah disusun simpan ke array atau database
        categories.push(newCategory);
        //jika data berhasil disimpan
        res.status(200).json({ message: "Category berhasil dibuat", category: newCategory });
       
    
};


//3.menampilkan data category berdasarkan id
export const showCategory = (req: Request, res: Response) => {};

//4.mengupdate category berdasarkan id
export const updateCategory = (req: Request, res: Response) => {};


//5.menghapus category berdasarkan id
export const deleteCategory = (req: Request, res: Response) => {};