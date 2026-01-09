import { Author } from "./author";

export type Book ={
    id:number;
    title:string;
    authors:Author[];
    publishedYear:number;
}