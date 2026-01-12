import { Author } from "../models/author";
import { Request, Response } from "express";

// In-memory array to store authors
let authors:Author[]=[
    {id:1, name:"J.K. Rowling", birthYear:1965},
    {id:2, name:"George R.R. Martin", birthYear:1948},
    {id:3, name:"J.R.R. Tolkien", birthYear:1892}
]


// Controller to get all authors
const getAllauthors =async (req:Request,res:Response)=>res.status(200).json(authors);

// Controller to get author by ID
const getAuthorById = async (req:Request,res:Response)=> {
    const id = parseInt(req.params.id);
    const author = authors.find(author=>author.id===id);
    if(!author){
       return res.status(404).json({message:"author not found"});
    }
    return res.status(200).json(author);
};

// Controller to add a new author
const addAuthor = async (req:Request,res:Response)=>{
    const author = req.body;
    if(!authors.includes(author)){
        authors.push(author);
       return res.status(201).json({message:"Author added successfully"})
    }

    return res.status(400).json({Message:"Author already exists"})
};

// Controller to update an existing author
const updateAuthor = async (req:Request,res:Response)=>{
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

// Controller to delete an author
const deleteAuthor = async (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const index = authors.findIndex(author=>author.id===id);

    if(index===-1){
        return res.status(404).json({message:"Author not found"});
    }

    authors = authors.filter(author=>author.id !== id);
    return res.status(200).json({message:"Author deleted successfully"})
};

export {getAllauthors,getAuthorById,addAuthor,updateAuthor,deleteAuthor};