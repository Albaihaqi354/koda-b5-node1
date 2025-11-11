import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan tanggal (format DD-MM-YYYY): ", (inputDate) => {
  const parts = inputDate.split("-");

  if (parts.length !== 3) {
    console.log("Format tanggal salah");
    rl.close();
    return;
  }

  const [day, month, year] = parts;

  if (
    day.length !== 2 ||
    month.length !== 2 ||
    year.length !== 4 ||
    isNaN(day) ||
    isNaN(month) ||
    isNaN(year)
  ) {
    console.log("Format tanggal salah");
    rl.close();
    return;
  }

  const date = new Date(`${year}-${month}-${day}`);

  const valid =
    date.getFullYear() == year &&
    date.getMonth() + 1 == Number(month) &&
    date.getDate() == Number(day);

  if (!valid) {
    console.log("Format tanggal salah");
  } else {
    const formatted = `${day}/${month}/${year}`;
    console.log("Hasil konversi:", formatted);
  }

  rl.close();
});