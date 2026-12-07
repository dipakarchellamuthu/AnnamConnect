export const notFound = (req, res, next) => {
    res.status(404);
    next(new Error(`Route not found: ${req.originalUrl}`));
}

export const errorHandler = (err, req, res, next) => {
    let status = err.statusCode && err.statusCode!==200? err.statusCode : 500;
    let message = err.message;

    if(err.name === "ValidationError"){
        status = 400;
        message = Object.values(err.errors).map((e) => e.message).join(", ");
    }

    if(err.code === 11000){
        status = 409;
        message = "An account with this email already exists";
    }

    res.status(status).json({
        message,
        ...(process.env.NODE_ENV !== 'production' && {stack: err.stack})
    })
}