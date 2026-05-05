// ==================================================
// script.js - Search & Filter Siswa Ultra Premium
// ==================================================

// Ambil input search & filter
const searchInput = document.getElementById('searchInput');
const filterKelas = document.getElementById('filterKelas');
const studentCards = Array.from(document.getElementsByClassName('student-card-wrapper'));

// Fungsi filter card
function filterCards() {
    const query = searchInput.value.toLowerCase();
    const kelas = filterKelas.value;

    studentCards.forEach(card => {
        const name = card.querySelector('.card-title').textContent.toLowerCase();
        const cardKelas = card.getAttribute('data-kelas');

        if(name.includes(query) && (kelas === 'all' || kelas === cardKelas)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Event listener
searchInput.addEventListener('keyup', filterCards);
filterKelas.addEventListener('change', filterCards);