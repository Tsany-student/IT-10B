
// console.log("1. Masukkan baju ke mesin cuci");

// setTimeout(() => {
//   console.log("2. Mesin cuci selesai");
// }, 2000);

// console.log("3. Sambil itu, kerjakan PR");

// Apa itu Promise?
// Promise adalah objek yang merepresentasikan proses asynchronous yang sedang berjalan.
//  Promise punya 3 keadaan:
// Pending → masih menunggu.

// Fulfilled → berhasil.

// Rejected → gagal.

// const kuy = async () => {
//   await new Promise(resolve => setTimeout(resolve, 1500));
//   console.log("Selesai setelah 1,5 detik");
// };
// kuy()

// const janji = new Promise((resolve, reject) => {
//   let sukses = true;

//   if (sukses) {
//     resolve("Janji ditepati 👍");
//   } else {
//     reject("Janji tidak ditepati 👎");
//   }
// });

// janji.then((hasil) => {
//   console.log("Berhasil:", hasil);
// }).catch((error) => {
//   console.log("Gagal:", error);
// }

// function tunggu(ms) {
//   return new Promise(resolve => setTimeout(resolve, ms));
// }

// async function belajar() {
//   console.log("1. Taro laptop");
//   await tunggu(2000); // tunggu 2 detik
  
//   console.log("2. Buka Laptop");
// }

// belajar();

// const kuy = async () => {
//   console.log("Mulai kegiatan");

//   await new Promise(resolve => setTimeout(resolve, 1500));
//   console.log("Selesai setelah 1,5 detik");
// };

// kuy();

// TUGAS 

// 1. Apa perbedaan sync dan async?
// snync : antri di kantin -- tunggu orang di depan kelar
// async : nyalain mesin cuci -- bisa nunggu sambil ngerjain Pr dulu atau apa kek

// 2. 
console.log("Sedang main game...");

const masak = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Game Kelar");
  }, 3000);
});

masak.then((hasil) => {
  console.log(hasil);
});

// 3. 
function tunggu(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function sholat() {
  console.log("1. Berwudhu");
  await tunggu(2000); // tunggu 2 detik
  console.log("2. Sholat berjamaah");
}

sholat();

// 4. Perbedaan function halo dan async function
//function halo : Return langsung bisa nilai, gak bisa pakek await, cocok untuk proses cepat
// async function : return selalu dalam bentuk promise, bisa pakek await di dalamnya, cocok untuk proses yang lambat
