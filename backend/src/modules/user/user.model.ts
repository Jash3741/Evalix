import { Schema,model,type InferSchemaType } from "mongoose";
import { boolean, email, lowercase, maxLength, minLength, string } from "zod";
import { required } from "zod/mini";
const userSchema = new Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        minLength:3,
        maxLength:30
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true,
    },
    passwordHash:{
        type:String,
        required:true,
        select:false,
    },
    role:{
        type:String,
        enum:[
            "admin",
            "candidate",
            "recruiter"
        ],
        default:"candidate",
        required:true,
    },
    isActive:{
        type: Boolean,
        default:true,
    },
},{
    timestamps:true,
    versionKey:false
});
userSchema.index({
    role:1
});

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model("User",userSchema);