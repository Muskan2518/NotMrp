const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const privateKey = fs.readFileSync(path.join(__dirname, '../private_key.pem'), 'utf8');

exports.signJwt = (payload) => {
  return new Promise((resolve, reject) => {
    jwt.sign(
      payload,
      privateKey,
      { expiresIn: '1h', algorithm: 'RS256' }, // Specify RS256 algorithm
      (err, token) => {
        if (err) {
          reject(err);
        } else {
          resolve(token);
        }
      }
    );
  });
};