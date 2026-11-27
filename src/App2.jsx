import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 //Laithan adhit 10
 const cityName= "Denpasar";
 const angkaPertama = 200;
 const angkakedua = 800;
 const total  = angkaPertama + angkakedua;

 console.log (cityName); // Output: Denpasar
 console.log (total); // Output: 1000



  const namaKelas = "Introduction to React & JavaScript Fundamentals";

const pesan = `Selamat datang di kelas "${namaKelas}".
Ini adalah baris kedua dari pesan menggunakan backticks.`;

console.log(pesan);

const prediksi1 = "80" + 10; 


const prediksi2 = Number("80") + 10; 

console.log('Prediksi 1 ("80" + 10)     :', prediksi1);
console.log('Prediksi 2 (Number("80") + 10):', prediksi2);

console.log(Number("Halo")); 
console.log(undefined + 5);  
console.log(Number(""));

function cekJumlahKurangDariSeratus(angka1, angka2) {
    const total = angka1 + angka2;
    return total < 100; 
}
const coba1 = cekJumlahKurangDariSeratus(40, 50);
console.log("Coba 40 & 50 (apakah < 100?):", coba1); 


const coba2 = cekJumlahKurangDariSeratus(60, 50);
console.log("Coba 60 & 50 (apakah < 100?):", coba2);

const siswa = {
    nama: "Budi",
    asal: "Denpasar",
    kelas: "React & JS"
};
console.log("Nama siswa:", siswa.nama);
console.log("Kota asal :", siswa.asal);

const daftarSiswa = [
    { nama: "Budi", asal: "Denpasar" },
    { nama: "Siti", asal: "Surabaya" },
    { nama: "Andi", asal: "Jakarta" }
];


daftarSiswa.forEach((item, index) => {
    console.log(`${index + 1}. ${item.nama} berasal dari kota ${item.asal}`);
});

const productNames= ["kaos,"Topi", "Tas"];
   
  
}

export default App
