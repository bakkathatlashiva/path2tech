const mongoose = require("mongoose");

const EntitySchema = new mongoose.Schema(
  {
    entityName: { type: String, required: true, index: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { strict: false },
);

module.exports = mongoose.model("Entity", EntitySchema);
