import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Siswa from "./pages/Siswa";
import Absensi from "./pages/Absensi";
import Nilai from "./pages/Nilai";

function App(){

return(

<BrowserRouter>

<div className="flex">

<Sidebar/>


<div className="
flex-1
p-8
bg-slate-100
">

<Routes>

<Route 
path="/"
element={<Dashboard/>}
/>

<Route
path="/siswa"
element={<Siswa/>}
/>

<Route
path="/absensi"
element={<Absensi/>}
/>

<Route
path="/nilai"
element={<Nilai/>}
/>

</Routes>


</div>


</div>

</BrowserRouter>

)

}


export default App;