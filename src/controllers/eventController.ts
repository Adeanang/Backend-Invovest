import { Request, Response } from "express";
import { event } from "../types/event";

let events: event[] = [];

//1.menampilkann data event
export const getEvents = (req: Request, res: Response) => {
    res.json(events);
};

//2.menyimpan data event
export const createEvent = (req: Request, res: Response) => {
    const { name, date, location, Description } = req.body;

    // Validasi input
    if (!name) {
        return res.status(400).json({ message: "Nama event harus diisi" });
    }

    //jika validasi berhasil, buat event baru
   const newEvent: event = {
        id:Date.now(),
        name : name,
        date : date,
        location : location,
        Description : Description
    };
    //jika sudah disusun simpan ke array atau database
    events.push(newEvent);
    //jika data berhasil disimpan
    res.status(200).json({ message: "Event berhasil dibuat", event: newEvent });
   
   };


//3.menampilkan data event berdasarkan id
export const showEvent = (req: Request, res: Response) => {};

//4.mengupdate event berdasarkan id
export const updateEvent = (req: Request, res: Response) => {};

//5.menghapus event berdasarkan id
export const deleteEvent = (req: Request, res: Response) => {};