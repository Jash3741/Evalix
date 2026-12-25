import { Schema, type InferSchemaType , model } from "mongoose";
const submissionSchema = new Schema({
    candiateId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    problemId:{
        type:Schema.Types.ObjectId,
        ref:"Problem",
        required:true,
    },
    assessmentId:{
        type:Schema.Types.ObjectId,
        ref:"Assessment",
        required:true,
    },
    language:{
        type:String,
        enum:[
            "javascript",
            "cpp",
            "java",
            "python",
        ],
        required:true,
    },
    sourceCode:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:[
            "pending",
            "queued",
            "running",
            "accepted",
            "wrong_answer",
            "runtime_error",
            "time_limit_exceeded",
            "compile_error"
        ],
        default:"pending",
    },
    executionTimeMS:{
        type:Number,
        min:0,
    },
    memoryUsedKb:{
        type:Number,
        min:0,
    },
    submittedAt:{
        type: Date,
        default: Date.now,
    }
},{
    timestamps:true,
    versionKey:false,
});
submissionSchema.index({
    candidateId:1,
    submittedAt:-1,
});
submissionSchema.index({
    problemId:1,
    status:1,
});
submissionSchema.index({
    assessmentId: 1,
    candidateId: 1,
    submittedAt: -1
});
export type Submission = InferSchemaType<typeof submissionSchema>;
export const SubmissionModel = model("Submission",submissionSchema);