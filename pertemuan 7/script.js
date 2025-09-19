// let username = null;
// let displayName = username ?? "Guest"; // ini opsi ke dua kalo gak username nya gak diisi
// console.log(displayName);


// let lokasi = "";
// let displayLokasi = lokasi || "indonesia";
// console.log(displayLokasi);

// // let username = "null";
// // let displayNameWithor = username || "Guest";
// // let displayNameWithNullish = username ?? "Guest";
// // console.log(displayNameWithor);
// // console.log(displayNameWithNullish);

// // untuk memberikan default value ?? || 

// let hari = "Senin";
// switch (hari) {
//   case "Senin":
//     console.log("Hari kerja");
//     break;
//   case "Sabtu":
//   case "Minggu":
//     console.log("Hari libur");
//     break;
//   default:
//     console.log("Hari tidak dikenal");
// }
// let username = "Rizki"
// // let lokasi = "indonesia"
// let result = null ?? ( username || "Default");
// console.log(result);    

let userInput = null;
let isLoggedIn = true;
let result = isLoggedIn ? userInput : "Guest";
console.log(result);
let displayName = isLoggedIn && (userInput ?? "Guest");
console.log(displayName);

let umur = 0;
let hasil = umur ?? 18;
console.log(hasil);
