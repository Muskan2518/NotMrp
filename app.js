const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken'); 
require('dotenv').config(); 
const app = express();
const path = require("path");
const fs=require("fs")
const { generateKeyPairSync } = require("crypto");
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

app.use(express.json()); 
app.use(cors());        

const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));



const privateKeyPath = path.join(__dirname, "private_key.pem");
const publicKeyPath = path.join(__dirname, "public_key.pem");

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

const authRoutes = require('./routes/authRoutes');
const productroutes =require('./routes/productroutes')
const contactroutes=require('./routes/contactroutes')
const transactionroutes=require("./routes/transactionroutes")
const reportroutes=require("./routes/reportroutes")

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Business Management API',
      version: '1.0.0',
      description: 'API documentation for the Business Management system.',
    },
    servers: [
      {
        url: '/api',
        description: 'Local development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js'], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use('/api', authRoutes);
app.use('/api', productroutes)
app.use('/api', contactroutes)
app.use('/api', transactionroutes)
app.use('/api', reportroutes)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});