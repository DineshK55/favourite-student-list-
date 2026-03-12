import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

function FavouriteStudents(){

const {favourites,removeFavourite} = useContext(StudentContext)

return(

<div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

<h2 className="text-xl font-semibold mb-4">
Favourite Students
</h2>

{
favourites.length === 0 &&
<p>No favourites yet</p>
}

{

favourites.map((student,index)=>{

return(

<div key={student.id} className="flex justify-between mb-3">

<span>{index+1}. {student.name}</span>

<button
onClick={()=>removeFavourite(student.id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>

Remove

</button>

</div>

)

})

}

</div>

)

}

export default FavouriteStudents