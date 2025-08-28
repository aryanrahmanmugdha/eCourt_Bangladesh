
import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
  title: { type: String, required: true },           
  details: { type: String, required: true },         
  tags: [{ type: String }],                          
  sourceUrl: { type: String },                       
}, { timestamps: true });

const Case = mongoose.model("Case", caseSchema);
export default Case;
