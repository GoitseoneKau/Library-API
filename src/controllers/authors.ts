import { Author } from "../models/author";
import { Request, Response } from "express";

let authors:Author[]=[
    {id:1, name:"J.K. Rowling", birthYear:1965},
    {id:2, name:"George R.R. Martin", birthYear:1948},
    {id:3, name:"J.R.R. Tolkien", birthYear:1892}
]



const getAllauthors =(req:Request,res:Response)=>res.status(200).json(authors);

const getAuthorById = (req:Request,res:Response)=> {
    const id = parseInt(req.params.id);
    const author = authors.find(author=>author.id===id);
    if(!author){
       return res.status(404).json({message:"author not found"});
    }
    return res.status(200).json(author);
};

const addAuthor = (req:Request,res:Response)=>{
    const author = req.body;
    if(!authors.includes(author)){
        authors.push(author);
       return res.status(201).json({message:"Author added successfully"})
    }

    return res.status(400).json({Message:"Author already exists"})
};

const updateAuthor = (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const updatedAuthor = req.body;
    if(id!==updatedAuthor.id){
        return res.status(400).json({message:"Author ID mismatch"});
    }

    const index = authors.findIndex(author=>author.id===id);
    if(index===-1){
        return res.status(404).json({message:"Author not found"});
    }

    authors = authors.map(author=>author.id===id ? {...author,...updatedAuthor}:author);
    return res.status(200).json({message:"Author updated successfully"})
};

const deleteAuthor = (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const index = authors.findIndex(author=>author.id===id);

    if(index===-1){
        return res.status(404).json({message:"Author not found"});
    }

    authors = authors.filter(author=>author.id !== id);
    return res.status(200).json({message:"Author deleted successfully"})
};

export {getAllauthors,getAuthorById,addAuthor,updateAuthor,deleteAuthor};