// Import dependencies
const express = require('express');
const dotenv = require('dotenv');
const router = require('./routes/index');
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
dotenv.config();
connectDB();


const app = express();

app.use(express.json());
app.use(cookieParser());  


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error', error: err.message });
});

app.get('/', (req, res) => res.send('Hello World!'));
app.use('/api', router);


app.listen(process.env.PORT,()=>{
    console.log(`server is running on http://localhost:${process.env.PORT}`);
    
})
