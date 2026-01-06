const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '../logs/DataLog.log');

const log = (value) => {
  const timestamp = new Date()
    .toISOString()
    .replace('T', ' ')
    .split('.')[0];

  const line = `${timestamp} | SENT | ${value}\n`;

  fs.appendFile(logFile, line, (err) => {
    if (err) {
      console.error("Failed to write log:", err);
    }
  });
};

module.exports = { log };
