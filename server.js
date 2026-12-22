const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const path = require('path');
const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');
const borrowingRoutes = require('./routes/borrowingRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// config 
dotenv.config();
// connect to database 
connectDB()
// middleware 
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);
app.use("/members", memberRoutes);
app.use("/borrowings", borrowingRoutes);
app.use("/dashboard", dashboardRoutes);

// routes 


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "public",'index.html'));
})
// server 





app.listen(process.env.PORT, () => {
    console.log('Server is running on port '+process.env.PORT);
})

 