import { useState, useEffect } from "react";
import app, { db } from "./firebase"; // Mengambil app dan db dari file firebase.js
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore"; // Fungsi Firestore untuk simpan & ambil data

function App() {
 
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [namaSiswa, setNamaSiswa] = useState("");
  const [nisn, setNisn] = useState("");
  const [kelas, setKelas] = useState("");
  const [daftarSiswa, setDaftarSiswa] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [cari, setCari] = useState("");
  const handleEdit = (siswa) => {
  setEditingId(siswa.id);
  setNamaSiswa(siswa.nama);
  setNisn(siswa.nisn);
  setKelas(siswa.kelas);
};
  const handleTambahSiswa = async (e) => {
    e.preventDefault();
  // Validasi: Pastikan tidak ada kolom kosong
  if (!namaSiswa || !nisn || !kelas) {
    alert("Mohon isi semua data (Nama, NISN, dan Kelas)!");
    return;
  }

  // Validasi: Cek NISN ganda (opsional, cek apakah sudah ada di daftarSiswa)
  const isDuplicate = daftarSiswa.some((siswa) => siswa.nisn === nisn && siswa.id !== editingId);
  if (isDuplicate) {
    alert("NISN ini sudah terdaftar!");
    return;
  }

    try {
    if (editingId) {
      // Jika editingId ada, lakukan Update data ke Firebase
      await updateDoc(doc(db, "siswa", editingId), {
        nama: namaSiswa,
        nisn: nisn,
        kelas: kelas,
      });
      alert("Data berhasil diupdate!");
      setEditingId(null); // Reset ID edit
    } else {
      // Jika tidak ada editingId, tambah data baru
      await addDoc(collection(db, "siswa"), {
        nama: namaSiswa,
        nisn: nisn,
        kelas: kelas,
        createdAt: new Date(),
      });
      alert("Data berhasil disimpan!");
    }

      // Reset Form & Refresh tabel
    setNamaSiswa("");
    setNisn("");
    setKelas("");
    ambilDataSiswa();
  } catch (error) {
    console.error("Gagal simpan/update: ", error);
  }
};
  // Fungsi 1: Mengambil daftar siswa dari Firebase Firestore
  const ambilDataSiswa = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "siswa"));
      const dataMurni = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDaftarSiswa(dataMurni);
    } catch (error) {
      console.error("Gagal mengambil data: ", error);
    }
  };
// Fungsi untuk memanggil data saat aplikasi pertama kali dijalankan
useEffect(() => {
  ambilDataSiswa();
}, []);
  // Fungsi 2: Menghapus data siswa dari Firebase
  const handleHapusSiswa = async (id, nama) => {
    const konfirmasi = window.confirm(`Apakah Anda yakin ingin menghapus data siswa bernama "${nama}"?`);
    if (!konfirmasi) return;

    try {
      await deleteDoc(doc(db, "siswa", id));
      alert("Data siswa berhasil dihapus!");
      ambilDataSiswa(); // Refresh tabel setelah dihapus
    } catch (error) {
      console.error("Gagal menghapus data: ", error);
      alert("waduh,Gagal menghapus data siswa nih.");
    }
  };

  // Fungsi 3: Menjalankan fungsi ambil data saat halaman pertama kali dibuka
  useEffect(() => {
    ambilDataSiswa();
  }, []);
  // Fungsi untuk membaca file CSV dan menyimpan ke Firebase secara massal
  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const teks = event.target.result;
      const baris = teks.split("\n");
      let jumlahBerhasil = 0;

      // Perulangan mulai dari baris ke-2 (karena baris ke-1 adalah nama kolom/header)
      for (let i = 1; i < baris.length; i++) {
        const barisData = baris[i].trim();
        if (!barisData) continue; 

        const [nama, nisn, kelas] = barisData.split(",");

        if (nama && nisn && kelas) {
          try {
            await addDoc(collection(db, "siswa"), {
              nama: nama.trim(),
              nisn: nisn.trim(),
              kelas: kelas.trim()
            });
            jumlahBerhasil++;
          } catch (err) {
            console.error("Gagal menyimpan data baris ke-" + i, err);
          }
        }
      }

      alert(`Sukses! Berhasil memasukkan ${jumlahBerhasil} data siswa secara massal.`);
      ambilDataSiswa(); // Refresh tabel agar data baru langsung muncul
    };

    reader.readAsText(file);
  };
  const renderContent = () => {
    const dataTampil = daftarSiswa.filter((siswa) => 
    siswa.nama.toLowerCase().includes(cari.toLowerCase()) || 
    siswa.nisn.includes(cari)
  );
    switch (activeMenu) {
    case "Dashboard":
      return (
        <div className="space-y-8 animate-fadeIn">
          {/* BANNER SELAMAT DATANG */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl shadow-lg shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-white">Selamat Datang Kembali, Pak Ripan Ganteng!</h2>
            <p className="text-blue-100 text-sm mt-1">
              Pantau perkembangan data siswa, absensi, dan nilai sekolah di sini.
            </p>
          </div>

          {/* KARTU STATISTIK RINGKAS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
              <p className="text-sm font-medium text-slate-400">Total Siswa</p>
              <h3 className="text-3xl font-black text-white mt-2">3 Murid</h3>
            </div>
            {/* ... (bisa ditambah kartu lain) ... */}
          </div>
        </div>
      );   
  case "Data Siswa":
      return (
        <div className="space-y-6">
          {/* 1. Header & Input Pencarian */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Data Siswa</h2>
            <input 
              type="text" 
              placeholder="Cari nama atau NISN..." 
              value={cari} 
              onChange={(e) => setCari(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* 2. Tabel Data */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-700">Daftar Siswa Terdaftar</h3>
              <label className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition">
                Upload Data Siswa (.CSV)
                <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold">
                  <tr>
                    <th className="p-4 text-center">No</th>
                    <th className="p-4">Nama Siswa</th>
                    <th className="p-4">NISN</th>
                    <th className="p-4">Kelas</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {dataTampil.map((siswa, index) => (
                    <tr key={siswa.id} className="hover:bg-gray-50 transition">
                      <td className="p-4 text-center text-gray-500">{index + 1}</td>
                      <td className="p-4 font-semibold text-gray-900">{siswa.nama}</td>
                      <td className="p-4 font-mono">{siswa.nisn}</td>
                      <td className="p-4">{siswa.kelas}</td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => handleHapusSiswa(siswa.id)} 
                          className="bg-red-50 text-red-600 px-3 py-1 rounded-md hover:bg-red-100 font-bold text-xs"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );      
      case "Data Siswa":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Manajemen Data Siswa 📁</h2>
            <p className="text-gray-650">Halaman untuk melihat, menambah, dan mengedit data siswa DIKDASMEN Cisarua.</p>
          </div>
        );
      case "Absensi":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Rekap Absensi Kelas 📝</h2>
            <p className="text-gray-650">Halaman isi kehadiran siswa harian.</p>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{activeMenu} 🏗️</h2>
            <p className="text-gray-650">Halaman {activeMenu} sedang dalam proses pengembangan layout.</p>
          </div>
        );
    }
  };

const menus = ["Dashboard", "Data Siswa", "Absensi", "Nilai", "Bank Soal", "Laporan"];

  return (
    <div className="flex h-screen bg-slate-950 font-sans overflow-hidden text-slate-100">
      
      {/* SIDEBAR KIRI (Premium Dark Theme & Elegan Scrollbar) */}
      <aside className="w-68 bg-slate-900 border-r border-slate-800 flex flex-col justify-between h-full flex-shrink-0 overflow-hidden shadow-2xl">
        
        {/* Kontainer Atas yang Mengunci Tinggi agar Menu Bisa Di-scroll */}
        <div className="flex flex-col h-[calc(100vh-76px)] flex-shrink">
          
          {/* Header Sidebar - Nama Aplikasi */}
          <div className="h-20 flex flex-col justify-center px-6 bg-slate-950 border-b border-slate-800 flex-shrink-0">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-500">Sistem Informasi</span>
            <h1 className="text-sm font-black text-white tracking-wide mt-0.5 leading-tight">
              SIM GURU DIKDASMEN<br/>
              <span className="text-blue-400">CISARUA</span>
            </h1>
          </div>
          
          {/* AREA NAVIGASI (Scrollbar Aktif, Tipis & Berwarna Gelap Elegan) */}
          <nav 
            className="flex-1 overflow-y-auto py-6 px-4 pr-2 space-y-1.5"
            style={{
              scrollbarWidth: 'thin',             /* Batang tipis untuk Firefox */
              scrollbarColor: '#475569 transparent' /* Warna batang abu-abu gelap, latar transparan */
            }}
          >
            {/* Trik CSS tambahan agar scrollbar di Chrome/Safari/Edge menjadi tipis & elegan */}
            <style>{`
              nav::-webkit-scrollbar {
                width: 6px; /* Mengatur agar batang scrollbar menjadi sangat tipis */
              }
              nav::-webkit-scrollbar-track {
                background: transparent; /* Latar belakang jalur transparan */
              }
              nav::-webkit-scrollbar-thumb {
                background-color: #475569; /* Warna abu-abu gelap slate */
                border-radius: 9999px; /* Membuat ujungnya membulat halus */
              }
              nav::-webkit-scrollbar-thumb:hover {
                background-color: #64748b; /* Warna agak terang saat kursor menyorot batang */
              }
            `}</style>

            {menus.map((menu) => {
              const isActive = activeMenu === menu;
              return (
                <button
                  key={menu}
                  onClick={() => setActiveMenu(menu)}
                  className={`w-full text-left block px-4 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 transform scale-[1.02]"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    <span>{menu}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Profil Singkat User */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/40 flex-shrink-0 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white shadow-inner">
            RP
          </div>
          <div>
            <p className="font-bold text-white text-sm leading-tight">Ripan, S.Pd.</p>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5 tracking-wider uppercase">Administrator</p>
          </div>
        </div>
      </aside>

      {/* AREA KONTEN KANAN */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
        <main className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </main>
      </div>

    </div>
  );
}

export default App;