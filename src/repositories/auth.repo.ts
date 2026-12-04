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

export const getUserById = async(id :string)=> {
    return await prisma.users.findFirst({
        where : {
            id : id
        },
        omit : {
            password : true
        }
    })
}

export const storeRefreshToken = async(data :{userId :string, token : string}) => {
    return await prisma.refresh.upsert({
        where : {
            userId : data.userId
        },

        update : {
            token : data.token
        },

        create : {
            userId : data.userId,
            token : data.token
        }
    })
}

export const getRefreshToken = async(userId :string) => {
    return await prisma.refresh.findFirst({
        where : {
            userId : userId
        }
    })
}