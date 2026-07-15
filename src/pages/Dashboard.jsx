export default function Dashboard(){

return(

<div>

<h1 className="
text-3xl
font-bold
">
Dashboard Guru
</h1>


<p className="mt-3">
Selamat datang di SIM Guru DIKDASMEN Pro v2
</p>


<div className="
grid
grid-cols-3
gap-5
mt-8
">

<div className="bg-white p-5 rounded-xl shadow">
<h2>Siswa</h2>
<p className="text-3xl font-bold">
120
</p>
</div>


<div className="bg-white p-5 rounded-xl shadow">
<h2>Kehadiran</h2>
<p className="text-3xl font-bold">
95%
</p>
</div>


<div className="bg-white p-5 rounded-xl shadow">
<h2>Rata-rata Nilai</h2>
<p className="text-3xl font-bold">
87
</p>
</div>


</div>


</div>

)

}