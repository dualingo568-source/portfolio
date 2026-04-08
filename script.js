// Typing Effect
let metin = "Benim Portfolyom";
let i = 0;

function yaz() {
    if (i < metin.length) {
        document.getElementById("yazi").innerHTML += metin[i];
        i++;
        setTimeout(yaz, 100);
    }
}
yaz();

// Dark Mode
function temaDegistir() {
    document.body.classList.toggle("dark");
}

// Projeler
let projeler = [
    { ad: "Site 1", kategori: "web" },
    { ad: "Site 2", kategori: "web" },
    { ad: "App 1", kategori: "mobil" },
    { ad: "App 2", kategori: "mobil" },
    { ad: "Site 3", kategori: "web" }
];

// Listeleme
function goster(liste) {
    let alan = document.getElementById("projeler");
    alan.innerHTML = "";

    liste.forEach(p => {
        alan.innerHTML += <div class="card">${p.ad}</div>;
    });
}

// Filtreleme
function filtrele(kategori) {
    if (kategori === "hepsi") {
        goster(projeler);
    } else {
        let filtreli = projeler.filter(p => p.kategori === kategori);
        goster(filtreli);
    }
}

// İlk yükleme
goster(projeler);