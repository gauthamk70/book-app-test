import commonAPI from './commonAPI'
import { server_url } from './serverURL'

// register API
export const registerAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/register`,reqBody)
}

// login API
export const loginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/login`,reqBody)
}

// google login API
export const googleLoginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/google-login`,reqBody)
}

// addBookApi
export const addBookAPI= async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${server_url}/user/add-book`,reqBody,reqHeader)
}

// get home books API
export const getHomeBooksAPI= async()=>{
    return await commonAPI("GET",`${server_url}/home-books`,{})
}

// get all books API
export const getAllBooksAPI= async(reqHeader)=>{
    return await commonAPI("GET",`${server_url}/all-books`,{},reqHeader)
}

// get user books API
export const getUserProfileBooksAPI= async(reqHeader)=>{
    return await commonAPI("GET",`${server_url}/user-books`,{},reqHeader)
}