import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan tanggal (format DD-MM-YYYY): ", (inputDate) => {
  const regex = /^(\d{2})-(\d{2})-(\d{4})$/;
  const match = inputDate.match(regex);

  if (!match) {
    console.log("Format tanggal salah");
    rl.close();
    return;
  }

  const [_, day, month, year] = match;

  const dateObj = new Date(`${year}-${month}-${day}`);

  const valid =
    dateObj.getFullYear() == year &&
    dateObj.getMonth() + 1 == Number(month) &&
    dateObj.getDate() == Number(day);

  if (!valid) {
    console.log("Format tanggal salah");
  } else {
    const formatted = `${day}/${month}/${year}`;
    console.log("Hasil konversi:", formatted);
  }

  rl.close();
});