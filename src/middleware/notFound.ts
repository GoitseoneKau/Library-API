import { NextFunction, Request, Response } from "express";


export const NotFound = (req:Request, res:Response, next:NextFunction) => {
    const error = res.status(404).send(`URL : ${req.url} not found`);
  next(error);
}