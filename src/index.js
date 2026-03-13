import express from 'express';
import {connectDB, sequelize} from './db.js';

const app = express();
app.use(express.json());
connectDB();

app.get('/health', async(req, res) => {
    try{
        await sequelize.authenticate();
        res.status(200).json({
            status: 'success',
            db: 'connected'
        });

    }catch(err){
        res.status(500).json({
            status: 'error',
            message: err.message
        })
    }
});
app.get('/' , async(req, res) => {
    try{
        res.status(200).json({
            status: 'apress liana',
            db: 'connected'
        })
    }catch(err){
        res.status(500).json({
            status: 'error',
            message: err.message
        })
    }
})
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})