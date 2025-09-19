// // Cetakk Biruuu
// class Buku {
//   constructor(judul, penulis, jumlahHalaman) {
//     this.judul = judul;
//     this.penulis = penulis;
//     this.jumlahHalaman = jumlahHalaman;
//   }
//   infoBuku() {
//     console.log("Buku berjudul " + this.judul +  " yang ditulis oleh " + 
//       this.penulis +  " memiliki " + this.jumlahHalaman + " halaman.");
//   }
// }

// let buku1 = new Buku("Bumi", "Tere Liye", 440);
// let buku2 = new Buku("Hujan", "Tere Liye", 320);

// buku1.infoBuku();
// buku2.infoBuku();


// function tampilSiswa(nama, umur, kelas) {
//   console.log(`Nama: ${nama}, Umur: ${umur}, Kelas: ${kelas}`);
// }

// let nama11 = "Rio";
// let umur11 = 20;
// let kelas11 = "9C";
// tampilSiswa(nama11, umur11, kelas11);

// const mahaSiswa = function (nama, umur, kelas) {
//   console.log(`Nama: ${nama}, Umur: ${umur}, Kelas: ${ kelas}`);
//   };
//   let nama1 = "Rio";
//   let umur1 = 20;
//   let kelas1 = "9C";
//   mahaSiswa(nama1, umur1, kelas1);
//   // Cetak Biru (class)

//   // Class Siswa
// class Siswa {
//   constructor(nama, umur, kelas) {
//     this.nama = nama;
//     this.umur = umur;
//     this.kelas = kelas;
//   }

//   info() {
//     console.log(`Nama: ${this.nama}, Umur: ${this.umur}, Kelas: ${this.kelas}`);
//   }
// }

// // Array untuk menyimpan siswa
// let daftarSiswa = [];

// // Membuat 1000 siswa
// for (let i = 1; i <= 1000; i++) {
//   let nama = `Siswa ${i}`;
//   let umur = 15 + (i % 5); // umur bervariasi antara 15-19
//   let kelas = `Kelas ${i % 12 + 1}`; // kelas 1-12
//   let siswaBaru = new Siswa(nama, umur, kelas);
//   daftarSiswa.push(siswaBaru);
// }

// // Menampilkan semua siswa
// daftarSiswa.forEach(siswa => siswa.info());

// class Mobil {
//   constructor(merk, tahun) {
//     this.merk = merk;
//     this.tahun = tahun;
//   }

//   info() {
//     console.log(`Mobil ${this.merk} keluaran tahun ${this.tahun}`);
//   }
// }

// let m1 = new Mobil("Toyota", 2020);
// m1.info(); // Output: Mobil Toyota keluaran tahun 2020

// class Orang {
//   constructor(nama) {
//     this.nama = nama;
//   }
//   perkenalan() {
//     console.log(`Halo, saya ${this.nama}`);
//   }
// }

// class Siswa extends Orang {
//   constructor(nama, kelas) {
//     super(nama); // Memanggil constructor dari class induk (Orang)
//     this.kelas = kelas; // Menambahkan properti khusus untuk Siswa
//   }

//   infoKelas() {
//     console.log(`${this.nama} ada di kelas ${this.kelas}`);
//   }
// }

// // Membuat objek dari kelas anak
// let siswa = new Siswa("Tsany", "XI B");

// siswa.perkenalan(); // Output: Halo, saya Naufal <-- Method warisan dari 'Orang'
// siswa.infoKelas();  // Output: Naufal ada di kelas 9C <-- Method asli milik 'Siswa'

// // Kelas Induk
// class Konten {
//   constructor(judul, pembuat) {
//     this.judul = judul;
//     this.pembuat = pembuat;
//   }

//   info() {
//     console.log(`${this.judul} oleh ${this.pembuat}`);
//   }
// }

// // Ini turunan : artikel
// class Artikel extends Konten {
//   constructor(judul, pembuat, jumlahKata) {
//     super(judul, pembuat);
//     this.jumlahKata = jumlahKata;
//   }

//   info() {
//     console.log(`Artikel: "${this.judul}" oleh ${this.pembuat} — ${this.jumlahKata} kata.`);
//   }
// }

// // ini Turunan : Vidio
// class Video extends Konten {
//   constructor(judul, pembuat, durasiMenit) {
//     super(judul, pembuat);
//     this.durasiMenit = durasiMenit;
//   }

//   info() {
//     console.log(`Video: "${this.judul}" oleh ${this.pembuat} — durasi ${this.durasiMenit} menit.`);
//   }
// }

// // membuat 2 obejk sama infonya
// let artikel1 = new Artikel("Belajar JavaScript", "Faris", 1200);
// let video1 = new Video("Dasar CSS", "Imam", 15);

// artikel1.info(); // ini yang artikel. terus munculnya : "Belajar javascript" oleh faris - 1200 kata
// video1.info();   // ini yang vidio, terus munculnya : "Dasar CSS oleh imam - durasi 15 menit.""

// class Hewan {
//   bersuara() {
//     console.log("Hewan ini mengeluarkan suara...");
//   }
// }

// class Kucing extends Hewan {
//   // Override (menimpa) method dari induknya
//   bersuara() {
//     console.log("Meow!");
//   }
// }

// class Ikan extends Hewan {
//   // Override (menimpa) method dari induknya
//   bersuara() {
//     console.log("wush! wush!");
//   }
// }

// let siMeong = new Kucing();
// let siFish = new Ikan();

// siMeong.bersuara(); // Output: Meow!
// siFish.bersuara(); // Output: Wush!1















// class BangunDatar {
//   hitungLuas() {
//     return 0;
//   }
// }

// class PersegiPanjang extends BangunDatar {
//   constructor(p, l) {
//     super();
//     this.p = p;
//     this.l = l;
//   }

//   hitungLuas() {
//     const luas = this.p * this.l;
//     console.log(`Luas Persegi Panjang (${this.p}x${this.l}): ${luas.toFixed(2)}`);
//   } 
// }

// class Lingkaran extends BangunDatar {
//   constructor(r) {
//     super();
//     this.r = r;
//   }

//   hitungLuas() {
//     const luas = Math.PI * this.r * this.r;
//     console.log(`Luas Lingkaran (r=${this.r}): ${luas.toFixed(2)}`);
//   }
// }

// class Segitiga extends BangunDatar {
//   constructor(alas, tinggi) {
//     super();
//     this.alas = alas;
//     this.tinggi = tinggi;
//   }

//   hitungLuas() {
//     const luas = (1/2) * this.alas * this.tinggi;
//     console.log(`Luas Segitiga (a=${this.alas}, t=${this.tinggi}): ${luas.toFixed(2)}`);
//   }
// }

// // kesimpen di array dan loop lalu dipanggil
// const bangunArray = [
//   new PersegiPanjang(4, 6),
//   new Lingkaran(3),
//   new Segitiga(5, 4)
// ];

// bangunArray.forEach(bangun => bangun.hitungLuas());




















// class RekeningBank {
//   // Properti private, ditandai dengan #. Tidak bisa diakses dari luar.
//   #saldo = 0; 

//   constructor(saldoAwal) {
//     if (saldoAwal > 0) {
//       this.#saldo = saldoAwal;
//     }
//   }

//   // Method publik untuk berinteraksi dengan saldo secara aman
//   deposit(jumlah) {
//     if (jumlah > 0) {
//       this.#saldo += jumlah;
//       console.log(`Deposit Rp${jumlah} berhasil. Saldo baru: Rp${this.#saldo}`);
//     }
//   }
//    penarik(jumlah){
//         if(jumlah <= 0 ){
//             console.log('Jumlah  penarikan harus lebih dari 0')
//         }else if(jumlah > this.#saldo){
//              console.log('Saldo tidak cukup untuk penarikan')
//         }

//         this.#saldo -=jumlah;
//         console.log(`Penarikan Rp${jumlah} berhasil. Sisa saldo Rp${this.#saldo}`)
//     }

//   cekSaldo() {
//     console.log(`Saldo Anda saat ini: Rp${this.#saldo}`);
//   } 
// }

// let rekeningBudi = new RekeningBank(50000);
// rekeningBudi.cekSaldo();  // Output: Saldo Anda saat ini: Rp50000
// rekeningBudi.deposit(20000); // Output: Deposit Rp20000 berhasil. Saldo baru: Rp70000

// // rekeningBudi.#saldo; // INI AKAN MENYEBABKAN ERROR






















// class BangunDatar {
//   hitungLuas() {
//     return 0;
//   }
// }


// // Persegi
// class Persegi extends BangunDatar {
//   constructor(sisi) {
//     super();
//     this.sisi = sisi;
//   }

//   hitungLuas() {
//     const luas = this.sisi * this.sisi;
//     console.log(`Luas Persegi (s=${this.sisi}): ${luas.toFixed(2)}`);
//   }
// }

// // Inni jajarGinjal
// class JajarGenjang extends BangunDatar {
//   constructor(alas, tinggi) {
//     super();
//     this.alas = alas;
//     this.tinggi = tinggi;
//   }

//   hitungLuas() {
//     const luas = this.alas * this.tinggi;
//     console.log(`Luas Jajar Genjang (a=${this.alas}, t=${this.tinggi}): ${luas.toFixed(2)}`);
//   }
// }

// // Ini trapesium 
// class Trapesium extends BangunDatar {
//   constructor(a, b, tinggi) {
//     super();
//     this.a = a; 
//     this.b = b; 
//     this.tinggi = tinggi;
//   }

//   hitungLuas() {
//     const luas = 0.5 * (this.a + this.b) * this.tinggi;
//     console.log(`Luas Trapesium (a=${this.a}, b=${this.b}, t=${this.tinggi}): ${luas.toFixed(2)}`);
//   }
// }

// // Ini nyimpan semua bangunDatar ke dalam array
// const bangunArray = [
//   new Persegi(5),
//   new JajarGenjang(6, 4),
//   new Trapesium(4, 6, 3)
// ];

// // Loop untuk memanggil hitung luas dari setiap bangunDatar (Intinya ngitung semuanya lahh)
// bangunArray.forEach(bangun => bangun.hitungLuas());






// class AkunSosial {
//   username;
//   #password;
//   #isLogin = false;

//   constructor(username, password) {
//     this.username = username;
//     this.#password = password;
//   }

//   login(password) {
//     if (password === this.#password) {
//       this.#isLogin = true;
//       console.log(`Login berhasil sebagai @${this.username}`);
//     } else {
//       console.log("Password salah!");
//     }
//   }

//   logout() {
//     this.#isLogin = false;
//     console.log("Berhasil logout");
//   }

//   gantiPassword(oldPass, newPass) {
//     if (oldPass !== this.#password) {
//       console.log("Password lama tidak cocok!");
//     } else if (newPass.length < 4) {
//       console.log("Password baru minimal 4 karakter.");
//     } else {
//       this.#password = newPass;
//       console.log("Password berhasil diganti.");
//     }
//   }

//   post(teks) {
//     if (!this.#isLogin) {
//       console.log("Silakan login terlebih dahulu sebelum membuat postingan.");
//     } else {
//       console.log(`Posting berhasil: ${teks}`);
//     }
//   }
// }

// let akunTsany = new AkunSosial("Tsany", "1234");
// akunTsany.login("1234");             
// akunTsany.logout();                  
// akunTsany.login("1234");            
// akunTsany.post("hello guys");        

// let akunFulan = new AkunSosial("Fulan", "abcd");
// akunFulan.login("salah");            
// akunFulan.gantiPassword("abcd", "xy");      
// akunFulan.gantiPassword("salah", "xyz123"); 
// akunFulan.gantiPassword("abcd", "xyz123");   
// akunFulan.login("xyz123");           
// akunFulan.post("Hai semua!");        




// class MesinKopi {
//   // Method private (detail rumit yang disembunyikan)
//   #gilingKopi() {
//     console.log("1. Menggiling biji kopi...");
//   }
//   #panaskanAir() {
//     console.log("2. Memanaskan air...");
//   }
//   #seduhKopi() {
//     console.log("3. Menyeduh kopi...");
//   }

//   // Method publik (tombol sederhana untuk pengguna)
//   buatEspresso() {
//     console.log("--- Membuat Espresso ---");
//     this.#gilingKopi();
//     this.#panaskanAir();
//     this.#seduhKopi();
//     console.log("Espresso Anda sudah jadi! ☕");
//   }
// }

// let mesin = new MesinKopi();
// // Kita hanya perlu menekan satu "tombol" sederhana:
// mesin.buatEspresso();
















// class MesinATM {
//   #saldo;

//   constructor(saldoAwal) {
//     this.#saldo = saldoAwal;
//   }

//   // Method private - disembunyikan
//   #verifikasiSaldo(jumlah) {
//     return jumlah <= this.#saldo;
//   }

//   // Method publik - pengguna cukup tahu ini
//   tarikTunai(jumlah) {
//     console.log(`\n--- Permintaan Tarik Tunai Rp${jumlah} ---`);

//     if (!this.#verifikasiSaldo(jumlah)) {
//       console.log(" Gagal: Saldo tidak cukup.");
//       return;
//     }

//     this.#saldo -= jumlah;
//     console.log(` Berhasil: Anda menarik Rp${jumlah}`);
//     this.cekSaldo(); // Menampilkan sisa saldo
//   }

//   cekSaldo() {
//     console.log(` Sisa saldo: Rp${this.#saldo}`);
//   }
// }

// // Penggunaan
// const atm = new MesinATM(100000);

// // Pengguna cukup pakai method publik
// atm.cekSaldo();       
// atm.tarikTunai(30000);
// atm.tarikTunai(80000); 






// class MesinCuci {
//   // "Private" secara kesepakatan (tidak benar-benar aman)
//   #isiAir() {
//     console.log("1. Mengisi air...");
//   }

//   #putarDrum() {
//     console.log("2. Memutar drum untuk mencuci...");
//   }

//   #keringkan() {
//     console.log("3. Memutar kencang untuk mengeringkan...");
//   }

//   // Method publik
//   mulaiCuci() {
//     console.log("--- Proses mencuci dimulai ---");
//     this.#isiAir();
//     this.#putarDrum();
//     this.#keringkan();
//     console.log(" Cucian selesai!");
//   }
// }

// const mesin = new MesinCuci();
// mesin.mulaiCuci();




// class MesinCuci {
//   #isiAir() {
//     console.log("1. Mengisi air...");
//   }

//   #putarDrum() {
//     console.log("2. Memutar drum untuk mencuci...");
//   }

//   #keringkan() {
//     console.log("3. Memutar kencang untuk mengeringkan...");
//   }

//   mulaiCuci() {
//     console.log(" Proses mencuci dimulai...");
//     this.#isiAir();        
//     this.#putarDrum();    
//     this.#keringkan();     
//     console.log(" Cucian selesai!");
//   }
// }





// // KESIMPULAN DARI CODINGAN YANG TELAH ANE CODING ADALAH : 

// // JIka mau private jangan tambahkan const atau jangan tambahkan code ini 
// // const mesin = new MesinCuci();
// //mesin.mulaiCuci();