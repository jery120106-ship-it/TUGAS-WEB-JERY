document.addEventListener("DOMContentLoaded", function () {

    let angka = 0;

    const nomor = document.getElementById("nomor");
    const tambah = document.getElementById("tambah");
    const kurang = document.getElementById("kurang");
    const status = document.getElementById("status");
    const gif = document.getElementById("gif");
    const progress = document.getElementById("progress");

    function updateDisplay() {
        nomor.textContent = angka;

        let persen = (angka / 20) * 100;
        if (persen > 100) persen = 100;
        progress.style.width = persen + "%";

        status.textContent = "Jumlah: " + angka;
    }

    tambah.addEventListener("click", () => {
        angka++;
        updateDisplay();
    });

    kurang.addEventListener("click", () => {
        if (angka > 0) angka--;
        updateDisplay();
    });

    updateDisplay();
});
linkArea.innerHTML = `
    <a href="menu.html" 
       class="fade-in inline-block mt-2 px-4 py-2 bg-amber-400 text-black rounded-full">
       Lihat Menu
    </a>
`;