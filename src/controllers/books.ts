import { NextFunction, Request, Response } from "express";
import { Book } from "../models/book";
import appError from "./errorHandler";
import { authors } from "./authors";


// In-memory array to store books
let books:Book[] =[
    {id:1, title:"Harry Potter and the Philosopher's Stone", authors:[{id:1, name:"J.K. Rowling", birthYear:1965}], publishedYear:1997},
    {id:2, title:"A Game of Thrones", authors:[{id:2, name:"George R.R. Martin", birthYear:1948}], publishedYear:1996},
    {id:3, title:"The Hobbit", authors:[{id:3, name:"J.R.R. Tolkien", birthYear:1892}], publishedYear:1937}
]

// Controller to get all books
const getAllBooks = async (req:Request,res:Response)=>res.status(200).json(books);



// Controller to get book by ID
const getBookById = async (req:Request,res:Response)=> {
    const id = parseInt(req.params.id);
    const book = books.find(book=>book.id===id);

    if(!book){
        throw new appError("Book not found", 404);
    }
    return res.status(200).json(book);
};

// Controller to add a new book
const addBook = async (req:Request,res:Response)=>{
    const book = req.body as Book;

    
    
    if(!books.includes(book)){
        books.push(book);
       return res.status(201).json({message:"Book added successfully"})
    }

    throw new appError("Book already exists", 400);
};

// Controller to update an existing book
const updateBook = async (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const updatedBook = req.body;
    if(id!==updatedBook.id){
        throw new appError("Book ID mismatch", 400);
    }

    const index = books.findIndex(book=>book.id===id);
    if(index===-1){
        throw new appError("Book not found", 404);
    }

    books = books.map(book=>book.id===id ? {...book,...updatedBook}:book);
    return res.status(200).json({message:"Book updated successfully"})
};

// Controller to delete a book
const deleteBook = async (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const index = books.findIndex(book=>book.id===id);

    if(index===-1){
        throw new appError("Book not found", 404);
    }

    books = books.filter(book=>book.id !== id);
    return res.status(200).json({message:"Book deleted successfully"})
};


const getBooksByAuthor = async (req:Request,res:Response)=>{
    const id = parseInt(req.params.id);
    const author = authors.find(author=>author.id===id);
    if(!author){
        throw new appError("Author not found", 404);
    }
    const authorBooks = books.filter(book=>book.authors.some(a=>a.id===id));
    const booksTitles = authorBooks.map(book=>({title:book.title, publishedYear:book.publishedYear}));
    return res.status(200).json(booksTitles);
}


export {getAllBooks,getBookById,addBook,updateBook,deleteBook,getBooksByAuthor};