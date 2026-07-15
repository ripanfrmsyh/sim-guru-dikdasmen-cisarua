import {useState} from "react";


export default function Nilai(){


const [nilai,setNilai]=useState([

{
nama:"Ahmad Fauzan",
tugas:90,
uh:85,
pts:88
},

{
nama:"Siti Aisyah",
tugas:95,
uh:90,
pts:92
}

]);



function ubahNilai(index,kolom,value){

const baru=[...nilai];

baru[index][kolom]=Number(value);

setNilai(baru);

}



function rata(s){

return (
(
s.tugas+
s.uh+
s.pts
)
/3
).toFixed(2)

}



return(

<div>


<h1 className="
text-3xl
font-bold
mb-5
">
Penilaian Siswa
</h1>



<div className="
bg-white
p-5
rounded-xl
shadow
">


<table className="
w-full
border
">


<thead>

<tr className="bg-gray-100">

<th className="border p-2">
Nama
</th>

<th className="border p-2">
Tugas
</th>

<th className="border p-2">
UH
</th>

<th className="border p-2">
PTS
</th>

<th className="border p-2">
Rata-rata
</th>

</tr>

</thead>



<tbody>


{
nilai.map((siswa,index)=>(


<tr key={index}>


<td className="border p-2">
{siswa.nama}
</td>


<td className="border p-2">

<input

className="border w-20 p-1"

value={siswa.tugas}

type="number"

onChange={(e)=>
ubahNilai(
index,
"tugas",
e.target.value
)
}

/>

</td>


<td className="border p-2">

<input

className="border w-20 p-1"

value={siswa.uh}

type="number"

onChange={(e)=>
ubahNilai(
index,
"uh",
e.target.value
)
}

/>

</td>



<td className="border p-2">

<input

className="border w-20 p-1"

value={siswa.pts}

type="number"

onChange={(e)=>
ubahNilai(
index,
"pts",
e.target.value
)
}

/>

</td>



<td className="border p-2 font-bold">

{rata(siswa)}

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