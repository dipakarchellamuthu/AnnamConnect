import asyncHandler from "../utils/asyncHandler.js"
import jwt from "jsonwebtoken";
import User from "../models/User.js"

export const protect = asyncHandler(async(req, res, next) => {
    const header = req.headers.authorization;

    if(!header || !header.startsWith("Bearer")){
        res.status(401);
        throw new Error("Not authorized, no token");
    }

    const token = header.split(" ")[1];

    let decoded;
    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    }
    catch{
        res.status(401);
        throw new Error("Not authorized, token invalid or expired");
    }

    const user = await User.findById(decoded.id);
    if(!user){
        res.status(401);
        throw new Error("Not authorized, user no longer exists");
    }

    req.user = user;
    next();
}
);

export const authorize = (...roles) => (req, res, next) => {
    if(!roles.includes(req.user.role)){
        res.status(403);
        throw new Error(`Access denied: requires role ${roles.join(" or ")}`)
    }
    next();
}