import { NextFunction, Request, Response } from "express";
import { Book } from "../models/book";

let books:Book[] =[
    {id:1, title:"Harry Potter and the Philosopher's Stone", authors:[{id:1, name:"J.K. Rowling", birthYear:1965}], publishedYear:1997},
    {id:2, title:"A Game of Thrones", authors:[{id:2, name:"George R.R. Martin", birthYear:1948}], publishedYear:1996},
    {id:3, title:"The Hobbit", authors:[{id:3, name:"J.R.R. Tolkien", birthYear:1892}], publishedYear:1937}
]


const asyncHandler = async (fn:Function) => (req:Request,res:Response,next:NextFunction)=>{
    Promise.resolve(fn(req,res,next)).catch(next);
}


const getAllBooks = (req:Request,res:Response)=>res.status(200).json(books);

const getBookById = (req:Request,res:Response)=> {
    const id = parseInt(req.params.id);
    const book = books.find(book=>book.id===id);

    if(!book){
       return res.status(404).json({message:"Book not found"});
    }
    return res.status(200).json(book);
};

const addBook = (req:Request,res:Response)=>{
    const book = req.body as Book;
    
    if(!books.includes(book)){
        books.push(book);
       return res.status(201).json({message:"Book added successfully"})
    }

    return res.status(400).json({Message:"Boook already exists"})
};

const updateBook = (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const updatedBook = req.body;
    if(id!==updatedBook.id){
        return res.status(400).json({message:"Book ID mismatch"});
    }

    const index = books.findIndex(book=>book.id===id);
    if(index===-1){
        return res.status(404).json({message:"Book not found"});
    }

    books = books.map(book=>book.id===id ? {...book,...updatedBook}:book);
    return res.status(200).json({message:"Book updated successfully"})
};

const deleteBook = (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const index = books.findIndex(book=>book.id===id);

    if(index===-1){
        return res.status(404).json({message:"Book not found"});
    }

    books = books.filter(book=>book.id !== id);
    return res.status(200).json({message:"Book deleted successfully"})
};

export {getAllBooks,getBookById,addBook,updateBook,deleteBook};