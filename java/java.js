// ======================
// THE FAIRY PICKED
// ======================

let cart = [];
// Variabel sementara untuk menyimpan data kategori yang sedang dipilih sebelum harganya di-input
let tempCategory = "";
let tempFee = 0;

// ==========================================================================
// 1. TOMBOL "PILIH" DIKLIK: MUNCULKAN POP-UP DI TENGAH
// ==========================================================================
function addItem(categoryName, jastipFee) {
    // Simpan data ke variabel sementara
    tempCategory = categoryName;
    tempFee = jastipFee;

    // Tampilkan nama kategori di dalam teks pop-up
    document.getElementById("modalCategoryName").innerText = categoryName;
    // Kosongkan kolom input harga agar bersih setiap kali dibuka
    document.getElementById("inputHargaBarang").value = "";

    // Munculkan pop-up modal harga di tengah layar
    document.getElementById("priceModal").style.display = "flex";
}

// ==========================================================================
// 2. TOMBOL "MASUKKAN KERANJANG" DIKLIK (DI DALAM POP-UP)
// ==========================================================================
function submitItemToCart() {
    const hargaInputValue = document.getElementById("inputHargaBarang").value;

    // Bersihkan input agar hanya berupa angka murni
    let hargaBarang = parseInt(hargaInputValue.replace(/[^0-9]/g, '')) || 0;

    // Validasi: Harga barang tidak boleh kosong atau Rp0
    if (hargaBarang <= 0) {
        alert("Mohon masukkan perkiraan harga barang terlebih dahulu, ya! ✨");
        return;
    }

    // Masukkan data final gabungan ke array keranjang belanja
    cart.push({
        category: tempCategory,
        fee: tempFee,
        price: hargaBarang,
        totalItemCost: hargaBarang + tempFee // Total = Harga Barang + Fee Jastip
    });

    // Sembunyikan pop-up harga kembali
    closePriceModal();

    // Perbarui tampilan daftar keranjang belanja di layar
    renderCart();
}

// ======================
// TUTUP POP-UP HARGA
// ======================
function closePriceModal() {
    document.getElementById("priceModal").style.display = "none";
}

// ======================
// HAPUS ITEM DARI KERANJANG
// ======================
function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

// ==========================================================================
// RENDER TAMPILAN LIST KERANJANG BELANJA
// ==========================================================================
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    let html = "";
    let grandTotal = 0;

    if (cart.length === 0) {
        html = "<p>Belum ada item dipilih.</p>";
    } else {
        cart.forEach((item, index) => {
            grandTotal += item.totalItemCost;
            html += `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; background: #fff5f8; padding: 10px; border-radius: 8px;">
                <div>
                    <strong>${item.category}</strong><br>
                    <span style="font-size: 13px; color: #666;">Harga: Rp${item.price.toLocaleString("id-ID")} + Fee: Rp${item.fee.toLocaleString("id-ID")}</span>
                </div>
                <button onclick="removeItem(${index})" style="background: none; border: none; color: #ff6ba6; cursor: pointer; font-weight: bold;">Hapus</button>
            </div>
            `;
        });
    }

    if (cartItems) {
        cartItems.innerHTML = html;
    }

    // Update nominal total gabungan akhir ke layar
    if(document.getElementById("total")) {
        document.getElementById("total").innerText = "Rp" + grandTotal.toLocaleString("id-ID");
    }
}