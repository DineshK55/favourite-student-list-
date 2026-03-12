import { createContext, useState } from "react"

export const StudentContext = createContext()

export const StudentProvider = ({children}) => {

const [favourites,setFavourites] = useState([])

function addFavourite(student){

const exists = favourites.find((item)=> item.id === student.id)

if(!exists){
setFavourites([...favourites,student])
}

}

function removeFavourite(id){

setFavourites(favourites.filter((item)=> item.id !== id))

}

return(

<StudentContext.Provider value={{favourites,addFavourite,removeFavourite}}>

{children}

</StudentContext.Provider>

)

}