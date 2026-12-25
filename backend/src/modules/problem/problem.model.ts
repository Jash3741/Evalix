import { Schema,model,Types,type InferSchemaType } from "mongoose";
import { maxLength, string } from "zod";
import { required } from "zod/mini";
const problemSchema = new Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        maxLength:150,
    },
    slug:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
    },
    difficulty:{
        type:String,
        enum:[
            "easy",
            "medium",
            "hard"
        ],
        required:true,
    },
    tags:{
        type:[String],
        default:[],
    },
    createdBy:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    isPublished:{
        type: Boolean,
        default:false,
    }
},{
        timestamps: true,
        versionKey: false
    });
problemSchema.index({
    difficulty:1,
    isPublished:1,
});
problemSchema.index({
    tags:1
});
export type Problem = InferSchemaType<typeof problemSchema>;
export const ProblemModel = model("Problem",problemSchema);
