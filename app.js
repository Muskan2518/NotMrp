

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken'); 
require('dotenv').config(); 
const app = express();
const path = require("path");
const fs=require("fs")
const { generateKeyPairSync } = require("crypto");

// Middleware
app.use(express.json()); 
app.use(cors());        


// Database Connection
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));



  // --- KEY GENERATION MOVED TO THE TOP ---
// Define paths for the key files in the backend root
const privateKeyPath = path.join(__dirname, "private_key.pem");
const publicKeyPath = path.join(__dirname, "public_key.pem");

// Always generate new RSA keys on server start
const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "pkcs1",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs1",
    format: "pem",
  },
});

fs.writeFileSync(privateKeyPath, privateKey);
fs.writeFileSync(publicKeyPath, publicKey);

console.log("🔁 New RSA key pair generated (overwritten every run)");
// ----------------------------------------

const authRoutes = require('./routes/authRoutes');






app.use('/api', authRoutes);



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});