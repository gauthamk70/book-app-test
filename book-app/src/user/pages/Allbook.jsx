import React, { useEffect, useState } from "react";
import { FaHome, FaBook, FaBriefcase, FaCog, FaEye } from "react-icons/fa";
import Header from "../components/Header";
import { getAllBooksAPI } from "../../services/allAPI";


function AllBook() {

  const [token,setToken]=useState("")
  const[allBooks,setAllBooks]=useState([])

useEffect(()=>{
  if(sessionStorage.getItem("token")){
    const userToken=sessionStorage.getItem("token")
    setToken(userToken)
    getallBooks(userToken)

  }
},[])

const getallBooks = async(token)=>{
    const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
      const result = await getAllBooksAPI(reqHeader)
      if(result.status==200){
        setAllBooks(result.data)
      }  else{
        console.log(result);
        
      }
}
console.log(allBooks);

  return (
   <>
   <Header/>
     {token? <div className="flex min-h-screen bg-gray-100">
  
        {/* Sidebar
        <div className="w-55 bg-blue-100 p-4">
          <h2 className="font-semibold mb-6">Ann</h2>
  
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-2 cursor-pointer">
              <FaHome /> Home
            </li>
            <li className="flex items-center gap-2 font-semibold cursor-pointer">
              <FaBook /> All Books
            </li>
            <li className="flex items-center gap-2 cursor-pointer">
              <FaBriefcase /> Careers
            </li>
            <li className="flex items-center gap-2 cursor-pointer">
              <FaCog /> Settings
            </li>
          </ul>
        </div> */}
  
        {/* Main Section */}
        <div className="flex-1">
  
          
  
          
  
          {/* Content */}
          <div className="p-6">
  
            <h2 className="text-center text-xl mb-4">All Books</h2>
  
            {/* Tabs
            <div className="flex justify-center gap-4 mb-6">
              <button className="border px-4 py-1 rounded bg-white">
                Book List
              </button>
              <button className="border px-4 py-1 rounded">
                Users
              </button>
            </div> */}
  
            {/* Book Grid */}
            <div className="grid grid-cols-4 gap-6">
  
              {/* Card 1 */}
             {allBooks.length>0?allBooks.map(book=>(<div className="bg-white p-3 rounded shadow relative">
                <FaEye className="absolute top-2 right-2 text-gray-500 cursor-pointer" />
                <img
                  src={book?.imageUrl}
                  className="w-full h-55 object-cover mb-3"
                />
                <h3 className="text-blue-600 text-sm">{book?.author}</h3>
                <p className="text-sm">{book?.title}</p>
                <p className="text-blue-600 text-sm">${book?.discountPrice}</p>
              </div>)):<p>Loading...</p> 
             }
  
           
              
  
            
  
            </div>
  
          </div>
        </div>
      </div>:<p>please login to view more</p>}
   </>
  );
}

export default AllBook;