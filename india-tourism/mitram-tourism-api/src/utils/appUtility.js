const crypto = require('crypto');
const apputil = require('../utils/appUtility');
// Define the encryption algorithm
const algorithm = 'aes-256-cbc-sach';

// Generate a random 32-byte key (for AES-256)
const key = crypto.randomBytes(32);

// Generate a random 16-byte initialization vector (IV)
const iv = crypto.randomBytes(16);


//loads environment variables from .env file into process.env
require("dotenv").config();

// Load the exact same Master Key from your .env file
const MASTER_KEY = Buffer.from(process.env.MASTER_KEY, 'hex');
function encrypt(decodedValue,masterKey,encryption_algo) {

  let result = null;
  try{
    if (encryption_algo !== 'aes-256-gcm') {
        throw new Error('Unsupported encryption algorithm');
    }
   // console.log('masterKey...',masterKey)
    // Accept a Buffer or a hexadecimal master key
    const key = Buffer.isBuffer(masterKey)
        ? masterKey
        : Buffer.from(masterKey, 'hex');
    //console.log('masterKey...',key)
    if (key.length !== 32) {
        throw new Error('Master key must be 32 bytes');
    }

    if (typeof decodedValue !== 'string') {
        throw new Error('decodedValue must be a string');
    }
//console.log('decoded value...',decodedValue)
    // Generate a unique 12-byte IV
    const iv = crypto.randomBytes(12);

    // Create AES-256-GCM cipher
    const cipher = crypto.createCipheriv(
        encryption_algo,
        key,
        iv,
        { authTagLength: 16 }
    );
  
    // Encrypt plaintext
    const encrypted = Buffer.concat([
        cipher.update(decodedValue, 'utf8'),
        cipher.final()
    ]);

    // Retrieve authentication tag
    const authTag = cipher.getAuthTag();

    // Pack IV + AuthTag + Ciphertext
    const encryptedPayload = Buffer.concat([
        iv,
        authTag,
        encrypted
    ]);
   // console.log('encryptedPayload....',encryptedPayload)
    // Return hexadecimal encrypted value
      result =  encryptedPayload.toString('hex');
  }catch (error) {
        console.error('Encryption failed:', error.stack);
    }
    return result;
}

/**
 * Decrypts encrypted data.
 * @param {object} text - An object containing the IV and encrypted data in hexadecimal format.
 * @returns {string} The decrypted string.
 */
function decrypt(encryptedVal,masterKey,decryption_algo) {
 const algorithm = 'aes-256-gcm';
 let result = null;
try{
    if (decryption_algo !== algorithm) {
        throw new Error('Unsupported algorithm');
    }
    console.log('encryptedVal....',encryptedVal)
    // Convert hexadecimal master key to Buffer if necessary
    const key = Buffer.isBuffer(masterKey)
        ? masterKey
        : Buffer.from(masterKey, 'hex');

    if (key.length !== 32) {
        throw new Error('Invalid master key length');
    }

    if (
        typeof encryptedVal !== 'string' ||
        !/^(?:[0-9a-fA-F]{2})+$/.test(encryptedVal)
    ) {
        throw new Error('Invalid hexadecimal encrypted value');
    }

    // Decode hexadecimal payload
    const raw = Buffer.from(encryptedVal, 'hex');

    if (raw.length < 28) {
        throw new Error('Invalid encrypted payload length');
    }

    // Extract IV
    const iv = raw.subarray(0, 12);

    // Extract authentication tag
    const authTag = raw.subarray(12, 28);

    // Extract ciphertext
    const ciphertext = raw.subarray(28);

    console.log('IV length:', iv.length);
    console.log('AuthTag length:', authTag.length);
    console.log('Ciphertext length:', ciphertext.length);

    const decipher = crypto.createDecipheriv(
        algorithm,
        key,
        iv,
        { authTagLength: 16 }
    );

    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final()
    ]);

    result =  decrypted.toString('utf8');
    console.log('decrypted value is...',result)
  }catch (error) {
        console.error('decryption failed:', error.stack);
    }
    return result;
}

 function generateOTP()
 {
     // Generates a random integer between 100000 (inclusive) and 999999 (inclusive)
  return crypto.randomInt(100000, 999999); 
 }

 function generateDeviceID()
 {
     // Generates a random integer between 100000 (inclusive) and 999999 (inclusive)
  return crypto.randomInt(10000000, 99999999); 
 }

  function generateBookingId()
 {
     // Generates a random integer between 100000 (inclusive) and 999999 (inclusive)
  return crypto.randomInt(10000000, 99999999); 
 }
 module.exports = {
  generateOTP: generateOTP,
  generateBookingId:generateBookingId,
  generateDeviceID:generateDeviceID,
  decrypt: decrypt,
  encrypt: encrypt
};