import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

function StudentList(){

const {addFavourite,favourites} = useContext(StudentContext)

const students = [

{id:1,name:"Dinesh"},
{id:2,name:"Rahul"},
{id:3,name:"Arun"},
{id:4,name:"Kumar"},
{id:5,name:"Vijay"}

]

return(

<div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

<h2 className="text-xl font-semibold mb-4">
Student List
</h2>

{

students.map((student,index)=>{

const alreadyAdded = favourites.find(item=> item.id === student.id)

return(

<div key={student.id} className="flex justify-between mb-3">

<span>{index+1}. {student.name}</span>

<button
disabled={alreadyAdded}
onClick={()=>addFavourite(student)}
className="bg-blue-500 text-white px-3 py-1 rounded disabled:bg-gray-400"
>

Add to Favourite

</button>

</div>

)

})

}

</div>

)

}

export default StudentList