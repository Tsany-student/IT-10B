const foods = ['Nasi Goreng', 'Pasta', 'Sate'];
console.log(foods[0]);
console.log(foods[1]);
console.log(foods [2]); 

for ( i = 0 ; i < 5 ; i++) {
    if ( (i == 0)) {
    continue;
    }
console.log("iteration", i);
}

const person = { name: 'Fulan', Tempat: 'Bandung', birthYear: 2024 };
for (const property in person) {
console.log(`${property} bernilai ${person [property]}`);
}

const names = ['Bebek', 'Ayam', 'Telor', 'Tempe'];
for (const item of names) {
console.log(item);
}

let i = 0
while (i < 5) {
console.log(`Angka ke-${i} adalah ${i}.`);
i++;
}

for (let i = 0; i < 5; i++) {
console.log(i);
}

for (let i = 1; i <= 3; i++) {
  console.log("Halo");
}

for (let i = 0 ; i < 10 ; i++) {
if (i === 5) {
continue;
}
console.log(i);
}