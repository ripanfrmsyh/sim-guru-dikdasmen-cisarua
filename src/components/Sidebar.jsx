import {
Home,
Users,
ClipboardCheck,
CalendarCheck,
BookOpen,
BarChart3,
Bot,
FileText
} from "lucide-react";

import {Link} from "react-router-dom";


export default function Sidebar(){

const menu=[
["Dashboard",Home,"/"],
["Siswa",Users,"/siswa"],
["Penilaian",ClipboardCheck,"/nilai"],
["Absensi",CalendarCheck,"/absensi"],
["Bank Soal",BookOpen,"/soal"],
["Analitik",BarChart3,"/analitik"],
["AI Assistant",Bot,"/ai"],
["e-Rapor",FileText,"/erapor"]
];


return(

<div className="
w-64
min-h-screen
bg-blue-700
text-white
p-5
">


<h1 className="
font-bold
text-xl
mb-8
">
SIM GURU
</h1>


{
menu.map(([nama,Icon,path])=>(

<Link
key={nama}
to={path}
className="
flex
gap-3
items-center
p-3
rounded-lg
hover:bg-blue-600
mb-2
"
>

<Icon size={20}/>

{nama}

</Link>

))
}


</div>

)

}