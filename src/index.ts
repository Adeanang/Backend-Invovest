import express from "express"; 
import cors from "cors"; 

import eventRoutes from "./routes/eventRoutes";
import categoriesRoutes from "./routes/categoriesRoutes";
import pembicaraRoutes from "./routes/pembicaraRoutes";
 
const app = express(); 
const port = 3000; 
 
app.use(cors()); 
app.use(express.json()); 
 
app.get("/", (req, res) => {  
    res.send("ini adalah API untuk Invofest"); 
}); 
 
app.use("/events", eventRoutes);
app.use("/categories", categoriesRoutes);
app.use("/pembicara", pembicaraRoutes);

app.listen(port, () => {  console.log(`Server is running on http://localhost:${port}`); 
}); 
