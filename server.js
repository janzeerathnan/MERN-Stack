import express from 'express';
import cors from 'cors';
import mongoose  from 'mongoose';
import dotenv from 'dotenv'; 

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


// GET Port Number from env or run 5000
const PORT = process.env.PORT || 5000;

// Create Schema
const TextSchema = new mongoose.Schema(
    {
        text:{
            type: String,
            require: true,
            trim: true
        }
    },{timestamps: true}
);


// Create Model
const Text = mongoose.model("Crud", TextSchema);

// GET API Connection

app.get('/api/text', async (req, res) =>{
    try {
        const texts = await Text.find();
        res.json(texts);
    } catch (error) {
        res.status(500).json({error: " Data Get Fail"});
    }
});

// Post API Connection
app.post('/api/text', async ( req, res) =>{
    try {
        const { text } = req.body; // Data Send
        if(!text){
            return res.status(400).json({error: 'Not Send Any Data.'})
        }
        const createtext = await Text.create({text: text.trim()});
        res.status(201).json(createtext);
    } catch (error) {
        res.status(500).json({error: "Fail"});
    }
});


// UPDATE API Connection
app.put('/api/text/:id', async ( req, res) =>{
    try {
        const id = req.params.id;
        const { text } = req.body; // Data Send
        if(!text){
            return res.status(400).json({error: 'Not Send Any Data.'})
        }
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error: "Invalid User ID."});
        }
        const updatedText = await Text.findByIdAndUpdate(id,{text: text.trim()});

        if(!updatedText) return res.status(404).json({error: "Not Updated"});

        res.status(201).json(updatedText);
        
    } catch (error) {
        res.status(500).json({error: "Fail"});
    }
});

//DELETE API COnnection
app.delete('/api/text/:id', async ( req, res) =>{
    try {
        const id = req.params.id;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error: "Invalid User ID."});
        }

        const deleteText = await Text.findByIdAndDelete(id);
        if(!deleteText) return res.status(404).json({error: "Not Deleted"});

        res.status(201).json({message: "Deteled Text Successfully."});
        
    } catch (error) {
        res.status(500).json({error: "Fail"});
    }
});


// Mogo DB Connection
mongoose.connect(process.env.MOGO_DB)
  .then(() => console.log('Mongo DB Is Connected!'))
  .catch((err) => console.error("Mongo DB Error" + err.meesage ));

app.listen(PORT, () => console.log(`Server is Running http://localhost:${PORT}`));
