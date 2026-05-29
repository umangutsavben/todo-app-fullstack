const mongoose = require("mongoose");
const { string, boolean } = require("zod");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const TodoSchema = new Schema({
    title : string,
    completed : {
        type: boolean,
        default: flase
    },
    userId : ObjectId
});

module.exports = mongoose.model("Todo",TodoSchema);