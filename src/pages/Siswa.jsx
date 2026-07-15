import {useState} from "react";


export default function Siswa(){

const [siswa,setSiswa]=useState([
{
id:1,
nisn:"123456",
nama:"Ahmad Fauzan",
kelas:"6A",
jk:"L"
},
{
id:2,
nisn:"123457",
nama:"Siti Aisyah",
kelas:"6A",
jk:"P"
}
]);


const [nama,setNama]=useState("");


function tambah(){

if(nama==="") return;


setSiswa([
...siswa,
{
id:Date.now(),
nisn:"-",
nama:nama,
kelas:"-",
jk:"-"
}
]);


setNama("");

}



return(

<div>


<h1 className="
text-3xl 
font-bold
mb-5
">
Manajemen Siswa
</h1>



<div className="bg-white p-5 rounded-xl shadow">


<div className="flex gap-3 mb-5">


<input

className="
border
p-2
rounded
flex-1
"

placeholder="Nama siswa"

value={nama}

onChange={(e)=>setNama(e.target.value)}

/>


<button

onClick={tambah}

className="
bg-blue-600
text-white
px-5
rounded
">

Tambah

</button>


</div>



<table className="
w-full
border
">


<thead>

<tr className="bg-gray-100">

<th className="border p-2">
No
</th>

<th className="border p-2">
NISN
</th>

<th className="border p-2">
Nama
</th>

<th className="border p-2">
Kelas
</th>

<th className="border p-2">
JK
</th>

</tr>

</thead>



<tbody>


{
siswa.map((item,index)=>(

<tr key={item.id}>

<td className="border p-2">
{index+1}
</td>


<td className="border p-2">
{item.nisn}
</td>


<td className="border p-2">
{item.nama}
</td>


<td className="border p-2">
{item.kelas}
</td>


<td className="border p-2">
{item.jk}
</td>


</tr>


))
}


</tbody>



</table>


</div>


</div>


)

}