import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: {type: String, trim: true, required: [true, "Name is required"]},
    email: {type: String, trim: true, unique: true, required: [true, "email is required"], match: [/^\S+@\S+\.\S+$/, "Please Enter a valid email"], lowercase: true},
    password: {type: String, minlength: [6, "Password should have minimum 6 characters"], required: true, select: false},
    role: {type: String, enum: ["donor", "receiver", "admin"], required: true},
    phone: {type: String, required: [true, "Phone is required"]},
    address: {type: String, trim: true},
    city: {type: String, trim: true},
    organisationName: {type:String, required: [function(){ return this.role === "receiver" }, "Organisation name is required for receivers"]}
},
{timestamps: true});

userSchema.pre("save", async function () {
    if(!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
}

export default mongoose.model("User", userSchema);