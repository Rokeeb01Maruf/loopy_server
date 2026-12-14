export interface userType{
    username : string,
    password : string,
    email : string
}

export interface generateUserTokentype{
    id : string,
    is_active : boolean
}

export interface accessTokenType{
    userId : string
}