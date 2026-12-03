import prisma from "../../config/prisma.js"
import type{ userType } from "../../utils/types.js"

export const storeUserData = async(user :userType)=> {
    return await prisma.users.create({
        data : user,
        select : {
            id : true,
            is_active : true
        }
    })
}

export const getUserByEmail = async(email :string)=> {
    return await prisma.users.findFirst({
        where : {
            email : email
        },
        select : {
            id : true,
            password : true,
            is_active : true
        }
    })
}