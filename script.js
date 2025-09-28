const adminEmail = "admin@mail.com";
const adminPass  = "admin123";

function toggleForm() {
  document.getElementById("register-form").style.display =
    document.getElementById("register-form").style.display === "none" ? "block" : "none";
  document.getElementById("login-form").style.display =
    document.getElementById("login-form").style.display === "none" ? "block" : "none";
}

function register() {
  let name = document.getElementById("reg-name").value;
  let email = document.getElementById("reg-email").value;
  let pass = document.getElementById("reg-pass").value;
  let pass2 = document.getElementById("reg-pass2").value;

  if (!name || !email || !pass) {
    alert("Semua field wajib diisi!");
    return;
  }
  if (pass !== pass2) {
    alert("Password tidak sama!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) {
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({ name: name, email: email, password: pass });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi berhasil untuk " + name + "!");
  toggleForm();
}

function login() {
  let email = document.getElementById("login-email").value;
  let pass = document.getElementById("login-pass").value;

  if (email === adminEmail && pass === adminPass) {
    window.location.href = "admin.html";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let found = users.find(u => u.email === email && u.password === pass);

  if (found) {
    localStorage.setItem("currentUser", email);
    window.location.href = "shop.html";
  } else {
    alert("Email atau password salah!");
  }
}

function loadUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let tbody = document.querySelector("#user-table tbody");
  tbody.innerHTML = "";
  users.forEach((u, i) => {
    let row = `<tr>
                <td>${i+1}</td>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td><button onclick="deleteUser('${u.email}')">Hapus</button></td>
              </tr>`;
    tbody.innerHTML += row;
  });
}

function deleteUser(email) {
  if (confirm("Yakin ingin menghapus user ini?")) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.filter(u => u.email !== email);
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
  }
}

function addProduct() {
  let name = document.getElementById("prod-name").value;
  let price = document.getElementById("prod-price").value;
  let img = document.getElementById("prod-img").value;

  if (!name || !price || !img) {
    alert("Semua field produk harus diisi!");
    return;
  }

  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({ name, price, img });
  localStorage.setItem("products", JSON.stringify(products));

  alert("Produk berhasil ditambahkan!");
  document.getElementById("prod-name").value = "";
  document.getElementById("prod-price").value = "";
  document.getElementById("prod-img").value = "";
}

function loadProducts() {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  let list = document.getElementById("product-list");
  list.innerHTML = "";
  products.forEach(p => {
    let item = `<div class="product">
                  <img src="${p.img}" alt="${p.name}">
                  <h4>${p.name}</h4>
                  <p>Rp ${p.price}</p>
                  <button>Beli</button>
                </div>`;
    list.innerHTML += item;
  });
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
