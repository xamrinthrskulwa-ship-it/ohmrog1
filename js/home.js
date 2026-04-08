// 🚪 ออกจากระบบ
function logout() {
  localStorage.removeItem("login");
  window.location.href = "index.html";
}

// 🔒 เช็คสิทธิ์ก่อนเข้า
function checkLogin() {
  if (localStorage.getItem("login") !== "true") {
    window.location.href = "index.html";
  }
}

// โหลดข้อมูลตอนเข้า index
if (document.getElementById("list")) {
  loadData();
}

// =========================
// 💾 เพิ่ม / แก้ไขข้อมูล
// =========================
function addData() {
  const name = document.getElementById("name").value;
  const student = document.getElementById("student").value;
  const money = document.getElementById("money").value;
  const donor = document.getElementById("donor").value;
  const year = document.getElementById("year").value;
  const type = document.getElementById("type").value;
  const pdf = document.getElementById("pdf").value;

  if (!name || !student || !money || !donor || !year || !type) {
    alert("⚠️ กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  let data = JSON.parse(localStorage.getItem("scholarships")) || [];

  let editIndex = localStorage.getItem("editIndex");

  if (editIndex !== null) {
    // ✏️ แก้ไข
    data[editIndex] = { name, student, money, donor, year, type, pdf };
    localStorage.removeItem("editIndex");
    localStorage.removeItem("editData");
  } else {
    // ➕ เพิ่มใหม่
    data.push({ name, student, money, donor, year, type, pdf });
  }

  localStorage.setItem("scholarships", JSON.stringify(data));

  alert("✅ บันทึกสำเร็จ");
  window.location.href = "home.html";
}

// =========================
// 📋 แสดงข้อมูล
// =========================
function renderCard(item, index) {
  return `
    <div class="card">
      <h3>${item.name}</h3>
      <p>🎓 ผู้รับทุน: ${item.student}</p>
      <p>💰 จำนวน: ${item.money} บาท</p>
      <p>👤 ผู้มอบทุน: ${item.donor}</p>
      <p>📅 ปี: ${item.year}</p>
      <p>📌 ประเภท: ${item.type}</p>
      ${item.pdf ? `<a href="${item.pdf}" target="_blank">📄 PDF</a>` : ""}

      <br><br>
      <button onclick="editData(${index})">✏️ แก้ไข</button>
      <button onclick="deleteData(${index})">🗑️ ลบ</button>
    </div>
  `;
}

function loadData() {
  let data = JSON.parse(localStorage.getItem("scholarships")) || [];
  const list = document.getElementById("list");

  list.innerHTML = "";

  data.forEach((item, index) => {
    list.innerHTML += renderCard(item, index);
  });

  loadDashboard();
}

// =========================
// 🗑️ ลบ
// =========================

function deleteData(index) {

  let data = JSON.parse(localStorage.getItem("scholarships")) || [];

  if (confirm("ลบข้อมูลนี้ใช่ไหม?")) {

    data.splice(index, 1);

    localStorage.setItem("scholarships", JSON.stringify(data));

    loadData();
  }

}



// =========================
// ✏️ แก้ไข
// =========================

function editData(index) {

  let data = JSON.parse(localStorage.getItem("scholarships")) || [];

  localStorage.setItem("editIndex", index);

  localStorage.setItem("editData", JSON.stringify(data[index]));

  window.location.href = "add.html";

} 

// โหลดข้อมูลไปใส่ form
function loadEdit() {
  let edit = JSON.parse(localStorage.getItem("editData"));

  if (edit) {
    document.getElementById("name").value = edit.name;
    document.getElementById("student").value = edit.student;
    document.getElementById("money").value = edit.money;
    document.getElementById("donor").value = edit.donor;
    document.getElementById("year").value = edit.year;
    document.getElementById("type").value = edit.type;
    document.getElementById("pdf").value = edit.pdf;
  }
}

// =========================
// 🔍 ค้นหา
// =========================
function searchData() {
  const keyword = document.getElementById("search").value.toLowerCase();
  let data = JSON.parse(localStorage.getItem("scholarships")) || [];

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(keyword) ||
    item.donor.toLowerCase().includes(keyword) ||
    item.student.toLowerCase().includes(keyword)
  );

  const list = document.getElementById("list");
  list.innerHTML = "";

  filtered.forEach((item, index) => {
    list.innerHTML += renderCard(item, index);
  });
}

// =========================
// 📊 Dashboard
// =========================
function loadDashboard() {
  let data = JSON.parse(localStorage.getItem("scholarships")) || [];

  let total = data.length;
  let sum = data.reduce((acc, item) => acc + Number(item.money), 0);

  if (document.getElementById("total")) {
    document.getElementById("total").innerText = total;
  }

  if (document.getElementById("sum")) {
    document.getElementById("sum").innerText = sum;
  }
}

