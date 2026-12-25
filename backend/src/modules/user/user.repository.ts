import { da } from "zod/locales";
import { UserModel, type User } from "./user.model.js";
export interface CreateUserData{
    username:string;
    email:string;
    passwordHash:string;
    role?:"candidate" | "admin" | "recruiter";
}
export interface UpdateUserData{
    username?:string,
    email?:string,
    passwordHash?:string,
    role?:"candidate" | "admin" | "recruiter",
}
//Method to be implemented
export interface UserRepository{
    create(data:CreateUserData):Promise<User>;
    findByEmail(email:string):Promise<User | null>;
    findById(id:string):Promise<User | null>;
    updateById(id:string,data:UpdateUserData):Promise<User | null>;
    deleteById(id:string):Promise<User | null >;
}
export class MongoUserRepository
    implements UserRepository {
    async create(data: CreateUserData): Promise<User> {
        return UserModel.create({
            ...data,
            email:data.email.trim().toLowerCase()
        });
    }

    async findByEmail(
        email: string
    ): Promise<User | null> {
        return UserModel.findOne({
            email: email.toLowerCase()
        }).exec();
    }

    async findById(
        id: string
    ): Promise<User | null> {
        return UserModel.findById(id).exec();
    }
    async updateById(id: string, data: CreateUserData): Promise<User | null>{
        const updateData = {...data};
        if(updateData.email)
        {
            updateData.email = updateData.email.trim().toLowerCase();
        }
        return UserModel.findByIdAndUpdate(
        id,updateData,{
        new: true,
        runValidators: true
    }
      ).exec();
    }
    async deleteById(id:string):Promise<User | null>{
        return UserModel.findByIdAndDelete(id);
    }
}