// Simple hex-based encryption/decryption utilities for admin password
// This provides basic obfuscation - not cryptographically secure but better than plain text

/**
 * Converts a string to hex representation
 */
export function stringToHex(str: string): string {
  return Array.from(str)
    .map(char => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Converts hex representation back to string
 */
export function hexToString(hex: string): string {
  const hexPairs = hex.match(/.{1,2}/g) || [];
  return hexPairs
    .map(pair => String.fromCharCode(parseInt(pair, 16)))
    .join('');
}

/**
 * Simple XOR encryption with a key for additional obfuscation
 */
export function encryptHex(str: string, key: string = 'mission'): string {
  let encrypted = '';
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    const keyCode = key.charCodeAt(i % key.length);
    const encryptedChar = charCode ^ keyCode;
    encrypted += encryptedChar.toString(16).padStart(2, '0');
  }
  return encrypted;
}

/**
 * Decrypt XOR encrypted hex string
 */
export function decryptHex(hex: string, key: string = 'mission'): string {
  const hexPairs = hex.match(/.{1,2}/g) || [];
  let decrypted = '';
  for (let i = 0; i < hexPairs.length; i++) {
    const charCode = parseInt(hexPairs[i], 16);
    const keyCode = key.charCodeAt(i % key.length);
    const decryptedChar = charCode ^ keyCode;
    decrypted += String.fromCharCode(decryptedChar);
  }
  return decrypted;
}
