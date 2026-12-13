import User from "../models/User.js"
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js"

const UserResponse = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    address: user.address,
    city: user.city,
    organisationName: user.organisationName
})

export const register = asyncHandler( async(req, res) => {
    const {name, email, password, role, phone, address, city, organisationName} = req.body;

    if(!['donor', 'receiver'].includes(role)){
        res.status(400);
        throw new Error("Role must be either donor or receiver");
    }

    const user = await User.create({name, email, password, role, phone, address, city, organisationName});

    res.json({
        token: generateToken(user._id),
        user: UserResponse(user)
    });
}
)

export const login = asyncHandler( async(req, res) => {
    const {email, password} = req.body;

    if(!email || !password){
        res.status(400);
        throw new Error("Email and password are required");
    }

    const user = await User.findOne({email}).select("+password");
    if(!user || !(await user.comparePassword(password))){
        res.status(401);
        throw new Error("Invalid email or password");
    }

    res.json({
        token: generateToken(user._id),
        user: UserResponse(user)
    })
}
);

export const getMe = (req, res) => {
    res.json({user: UserResponse(req.user)});
}

