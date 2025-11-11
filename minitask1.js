import readline from "node:readline"
import moment from "moment";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan tanggal (format DD-MM-YYYY): ", (inputDate) => {
    const parsedDate = moment(inputDate, "DD-MM-YYYY", true);

  if (!parsedDate.isValid()) {
    console.log("Format tanggal salah");
  } else {
    const formattedDate = parsedDate.format("DD/MM/YYYY");
    console.log("Hasil konversi:", formattedDate);
  }

  rl.close();
});