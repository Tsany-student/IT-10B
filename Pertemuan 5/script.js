let contoh = 'Backtick';
console.log('ini adalah : ${Contoh}'); 'ini adalah backtick'

let nama = 'Tsany';
let namapanjang = 'Tsany Al Fachrizy ${nama} Tsany';
console.log(namapanjang); 'Tsany Al Fachrizy'

let barang = "Ini adalah \nHp";
console.log(barang); // ini adalah Hp

let kalimat1 = `saya
Tsany`
console.log(kalimat1)

const currentYear = new Date(). getFullYear();
const text = `Saya lahir pada tahun ${currentYear}`;
console.log(text); // Saya lahir pada tahun 2025

// untuk mendefinisikan angka dalam sebuah tipe data kita bisa menggunakna tipe data number dan float, infinity, dan NaN

let angkaBulat = 10;

let angkaDesimal = 10.5;

let angkaInfinity = Infinity;

let angkaNaN = NaN;

console.log("Angka Bulat: " + angkaBulat);         
console.log("Angka Desimal: " + angkaDesimal);      
console.log("Angka Infinity: " + angkaInfinity);    
console.log("Angka NaN: " + angkaNaN);              3

const completed = true;
const passed = false;

console.log(completed, passed);

const isGreater = 5 > 2;
// output: true (5 lebih besar dari 2)
console.log(isGreater); 

let message = null;
// output: null
console.log(message);

let message2;
console.log(message);

let message3 = undefined;
// output: undefined
console.log(message);

const name1 = { first: 'Rezki', last: null };
const name2 = { first: 'Suryana', last: undefined };
// output: {"first": "Rezki","last":null}
console.log(JSON.stringify(name1));
// output: {"first": "Suryana"}
console.log(JSON.stringify(name2));

let siswa = {
nama: 'Ali',
umur:
15,
kelas: '9B'
};
console.log('Data Siswa:', siswa);

 // Membuat objek identitas pribadi
            const identitasPribadi = {
                nama: "Tsany",
                umur: 16,
                hobi: [
                    "Volly",
                    "Membaca Al-Qur'an", 
                    "Bca Buku",
                    "Main Game"
                ],
                kelas: "X B"
                };
                console.log(identitasPribadi);

                Array
let nilaiUjian = [80, 85, 90];
console.log('Nilai Ujian:', nilaiUjian);

let hasil = Math.pow(10, 1000);
console.log(hasil);

let angka1 = 123.456;
console.log(angka);

let angka2 = 123456;
let hasil2 = angka.toExponential(2);
console.log(hasil2);

let angka3 = 3.14159;
let hasil3 = angka.toFixed(2);
console.log(hasil3);

 function Logika(a, b) {
            // Cek tipe data
            if (typeof a !== 'number' || typeof b !== 'number') {
                return "Data yang diimput harus number";
            }
            // Logika perbandingan
            if (a > b) {
                return `${a} lebih besar dari ${b}`;
            } else if (a < b) {
                return `${a} lebih kecil dari ${b}`;
            } else {
                return `${a} sama dengan ${b}`;
            }
        }
        // Contoh penggunaan:
        console.log(Logika(5, 3));  // Output: "5 lebih besar dari 3"
        console.log(Logika(2, 4));  // Output: "2 lebih kecil dari 4"
        console.log(Logika(7, 7));  // Output: "7 sama dengan 7"
        console.log(Logika("abc", 5)); // Output: "Data yang diimput harus number"

const logika = (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') {
        return "Data yang diimput harus number";
        }
        if (a > b) {
            return `${a} lebih besar dari ${b}`;
            } else if (a < b) {
                return `${a} lebih kecil dari ${b}`;
                } else {
                    return `${a} sama dengan ${b}`;
                    }
                    }
                    console.log(logika(5, 3));  // Output: "5 lebih besar dari 3"
                    console.log(logika(2, 4));  // Output: "2 lebih kecil dari 4"
                    console.log(logika(7, 7));  // Output: "7 sama dengan 7"
                    console.log(logika("abc", 5)); // Output: "Data yang diimput harus number"
                    console.log(logika(10, 20)); // Output: "10 lebih kecil dari 20"
                    console.log(logika(30, 20)); // Output: "30 lebih besar dari 20"
                    console.log(logika(30, 30)); // Output: "30 sama dengan 30

const strnumber = 123;
const strFloat = '3.14';
const boolean = true;
const numFromString = Number(strnumber);
const floatFromString = Number(strFloat);
const numFromBoolean = Number(boolean);
console.log(numFromString); // output: 123
console.log(floatFromString); // output: 3.14
console.log(numFromBoolean); // output: 1

const cm = '20cm';
const px = '64px';
const intFromCM = parseInt(cm);
const intFromPX = parseInt(px);
console.log(intFromCM); // output: 20
console.log(intFromPX); // output: 64

const number = 123;
const string = 'Tsany Al Fachrizy';
const empty = null;
const boolFromNumber = Boolean (number);
const boolFromString = Boolean(string);
const boolFromNull = Boolean(empty);
console.log(boolFromNumber); // output: true
console.log(boolFromString); // output: true
console.log(boolFromNull); // output: false

const age = 20;
const message1 = 'Umurku: ' + age;
// output: Umurku: 20
console.log(message);

const strNumber = '123';
const result = strNumber * 2;
console.log(result); // output: 246