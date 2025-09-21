const mongoose = require('mongoose');
const s = new mongoose.Schema({
  name: String,
  svgId: String,   // maps to SVG path id
  meta: Object
});
module.exports = mongoose.model('State', s);
