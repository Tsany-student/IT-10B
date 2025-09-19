// const myset = new Set([1, 2, 3, 4, 5]);
// console.log(myset)

// const set = new Set();)
// set.add(1);
// set.add('Apple');
// set.add(1);
// set.add('Apple');
// console.log(set);

// const map = new Map();
// map.set('name', 'aras');
// map.set('last name', 'opraza');
// map.delete('last name');
// console.log(map);

// arrow function + splace array
const array = [1, 2, 3, 4, 5];

const arrow = (param1) => {
  param1.splice(2, 3)
  console.log(param1);
}
arrow(array);








// const myArray = [1, 2, 3, 4, 5];
// myArray.shift()
// console.log(myArray)

// perbedaan shift dan pop adalah : Kalo pop menghapus element terakhir contoh : [1,2,3,4,5] maka pop menghapus 5
// Nah kalo shift menghapus elemnt pertama contoh : [1,2,3,4,5] maka shift menghapus 1
function myFunc(... manyMoreArgs) {
  console.log(manyMoreArgs.length);
  console.log('manyMoreArgs', manyMoreArgs);
}
myFunc('one', 'two', 'three')

const animal= [
  'Ayam',
  'Kambing',
  'Bebek',
  'Kuda'
];
const [first, second, ...rest] = animal;
console.log(first);
console.log(second);
console.log(rest);

const animals = {
  Ayam: 'Unggas',
  Kambing: 'Mamalia',
  Bebek: 'Unggas',
  Kuda: 'Mamalia'
};

// Function biasa untuk menampilkan semua data
function showAnimals(data) {
  for (let key in data) { // looping semua property dalam object
    console.log(`${key} adalah jenis ${data[key]}`);
  }
}

showAnimals(animals);

// Arrow function
const showNumbers = (numbers) => {
  numbers.forEach((num, index) => {
    console.log(`Index ke-${index} nilainya ${num}`);
  });
};

// Array angka
const angka = [10, 20, 30, 40, 50];

// Memanggil fungsi
showNumbers(angka);

// Objek berisi data siswa
const siswa = {
  nama: "Ryan",
  umur: 16,
  hobi: "Membaca",
  sekolah: "SMA 1 Jakarta"
};

// Function expression untuk looping objek
const tampilkanData = function(obj) {
  for (let key in obj) {
    console.log(key + " : " + obj[key]);
  }
};

// Panggil function expression
tampilkanData(siswa);