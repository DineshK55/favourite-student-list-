import { BrowserRouter as Router,Routes,Route,Link } from "react-router-dom"
import StudentList from "./pages/StudentList"
import FavouriteStudents from "./pages/FavouriteStudents"
import { StudentProvider } from "./context/StudentContext"

function App(){

return(

<StudentProvider>

<Router>

<div className="p-10">

<h1 className="text-3xl font-bold text-center mb-6">
Favourite Student List
</h1>

<div className="flex gap-4 justify-center mb-8">

<Link to="/" className="bg-blue-500 text-white px-4 py-2 rounded">
Students
</Link>

<Link to="/favourites" className="bg-green-500 text-white px-4 py-2 rounded">
Favourite Students
</Link>

</div>

<Routes>

<Route path="/" element={<StudentList/>}/>

<Route path="/favourites" element={<FavouriteStudents/>}/>

</Routes>

</div>

</Router>

</StudentProvider>

)

}

export default App