const path = require('path');
const Database = require('better-sqlite3');

// read-only: data-va maatha mudiyaathu
const db = new Database(path.join(__dirname, 'shop.db'), { readonly: true });

function runQuery(sql) {
  const clean = sql.trim().replace(/;$/, '');

  if (!/^select\b/i.test(clean)) {
    throw new Error('SELECT query mattum thaan allowed');
  }
  if (/\b(drop|delete|update|insert|alter|create|attach|pragma)\b/i.test(clean)) {
    throw new Error('Aabathaana word irukku');
  }
  return db.prepare(clean).all();
}

module.exports = runQuery;