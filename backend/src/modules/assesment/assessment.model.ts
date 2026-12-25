import { Schema,type InferSchemaType,model } from "mongoose";
import { title } from "node:process";
import { required } from "zod/mini";
const assessmentSchema = new Schema({
    title:{
        type:String,
        trime:true,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    createdBy:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    problem:{
        type:[{
            problemId:{
                type:Schema.Types.ObjectId,
                ref:"Problem",
                required:true,
            },
            marks:{
                type:Number,
                required:true,
                min:1,
            },
            order:{
                type:Number,
                required:true,
                min:1,
            }
        }],
        default:[],
    },
    durationMinutes:{
        type:Number,
        required:true,
        min:1,
    },
    status:{
        type:String,
        enum:[
            "draft",
            "published",
            "closed",
        ],
        default:"draft",
    },
    startsAt:{
        type: Date,
        required:true,
    },
    endsAt:{
        type:Date,
        required:true,
    },
},
{
    timestamps:true,
    versionKey:false
});
assessmentSchema.index(
    {
        createdBy:1,
        status:1,
    }
);
assessmentSchema.index({
    startsAt:1,
    endsDate:1,
});

export type Assessment = InferSchemaType<typeof assessmentSchema>;
export const AssessmentModel = model("assessment",assessmentSchema);