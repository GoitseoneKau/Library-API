// Custom Error Class
class appError extends Error{
    constructor(public message:string, public statusCode:number){
        super(message);
    }
}

export default appError;