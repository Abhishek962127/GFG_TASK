import mongoose from "mongoose";
const booksSchema=new mongoose.Schema({
    id:{
        type:Number,
        require:true,
    },
    bookName:{
        type:String,
        require:true,
        unique:true
    },
    author:{
        type:String,
        require:true,
    }
})
const book=mongoose.model("Book", booksSchema);
export default book;