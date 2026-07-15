import {useState} from "react";


export default function Absensi(){


const [data,setData]=useState([

{
nama:"Ahmad Fauzan",
status:"Hadir"
},

{
nama:"Siti Aisyah",
status:"Hadir"
},

{
nama:"Budi Santoso",
status:"Hadir"
}

]);



function ubahStatus(index,status){

const baru=[...data];

baru[index].status=status;

setData(baru);

}



return (

<div>


<h1 className="
text-3xl
font-bold
mb-5
">
Absensi Siswa
</h1>



<div className="
bg-white
p-5
rounded-xl
shadow
">


<p className="mb-4">

Tanggal:
<b> 15 Juli 2026</b>

</p>



<table className="w-full border">


<thead>

<tr className="bg-gray-100">

<th className="border p-2">
No
</th>

<th className="border p-2">
Nama
</th>

<th className="border p-2">
Status
</th>

</tr>

</thead>



<tbody>


{
data.map((siswa,index)=>(


<tr key={index}>


<td className="border p-2">
{index+1}
</td>


<td className="border p-2">
{siswa.nama}
</td>


<td className="border p-2">

<select

className="border p-2 rounded"

value={siswa.status}

onChange={(e)=>
ubahStatus(index,e.target.value)
}

>

<option>
Hadir
</option>

<option>
Sakit
</option>

<option>
Izin
</option>

<option>
Alpa
</option>


</select>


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