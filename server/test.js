const askGemini = require('./ai');
const runQuery = require('./db');

askGemini('March la entha product athigama sale aachu? total quantity-um kaattu')
  .then(result => {
    console.log(result);
    console.table(runQuery(result.sql));
  })
  .catch(err => console.log(err.message));