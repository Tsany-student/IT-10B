
try {
    let nama = "Rezki";

    nama = "irfano";

    if (nama === "irfan") {
        console.log("Nama sudah di ganti menjadi IRFAN");
    } else {
        console.log("Masih pakek nama lama");
    }
} catch (error) {
    console.error("error woii:", error.message);
}

try {
    const nama = "rizki";
    
    nama = "Irfan"; 

    if (nama === "Irfan") {
        console.log("Nama udah jadi IRFAN!");
    } else {
        console.log("Masih pakek nama lama");
    }
} catch (error) {
    console.log("Terjadi error: Const kagak bisa di ubah.");
    console.log("Masih pakek nama lama");
}

  try {
      var nama = "rizki";

      nama = "irfan";

      if (nama === "irfan") {
        console.log("Nama di ganti jadi IRFAN!");
      } else {
        console.log("Masih pakek nama lama");
      }
    } catch (error) {
      console.log("Terjadi error:", error.message);
    }