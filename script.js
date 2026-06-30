// Restorandagi premium taomlar ro'yxati (9 ta eng sara taom)
var a = [
  {
    id: 1,
    name: 'Tomahawk Steyk',
    price: '520,000',
    description: 'Olovda pishirilgan oliy navli go\'sht, maxsus sarimsoqli sariyog\' va rozmarin bilan tortiladi.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400'
  },
  {
    id: 2,
    name: 'Fransuzcha Trufel Pizzasi',
    price: '145,000',
    description: 'Noyob qora trufel sousi, tayyorlangan barra motsarella pishlog\'i va maxsus xamir.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400'
  },
  {
    id: 3,
    name: 'Krevetkali Sezar Salati',
    price: '85,000',
    description: 'Grilda pishirilgan yirik qirollik krevetkalari, parmezan va qarsilloq suxarilar.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
  },
  {
    id: 4,
    name: 'Salmon Filat Gril',
    price: '210,000',
    description: 'Yengil olovda pishgan losos balig\'i bo\'lagi, limonli-qaymoqli sous va parhezbop sabzavotlar.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400'
  },
  {
    id: 5,
    name: 'Italyancha Fettuchini',
    price: '95,000',
    description: 'Uy sharoitida tayyorlangan makaron, qo\'ziqorinlar va tovuq filesi qo\'shilgan oq qaymoqli sous.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400'
  },
  {
    id: 6,
    name: 'Marmar Go\'shtli Burger',
    price: '75,000',
    description: 'Oliy sifatli marmar mol go\'shtidan tayyorlangan kotlet, cheddar pishlog\'i va maxsus burger sousi.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'
  },
  {
    id: 7,
    name: 'Fransuzcha Makaronlar',
    price: '155,000',
    description: 'Maskarpone pishlog\'i va matcha ko\'k choyi kukuni qo\'shib tayyorlangan eng mayin desert.',
    image: 'https://i.pinimg.com/originals/5c/3b/30/5c3b3081266dcbad49a5f3c9439389d1.jpg'
  },
  {
    id: 8,
    name: 'Yaponcha Tiramisu',
    price: '50,000',
    description: 'Maskarpone pishlog\'i va matcha ko\'k choyi kukuni qo\'shib tayyorlangan eng mayin desert.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400'
  },
  {
    id: 9,
    name: 'Asalli Fondan',
    price: '48,000',
    description: 'Ichidan issiq shokolad oqib chiquvchi keks, yonida vanilli muzqaymoq bo\'lagi bilan.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400'
  }
];

// Sayt ochilishi bilan taomlarni yuklash
document.addEventListener('DOMContentLoaded', function() {
  b();
});

// Taomlarni ekranlarga chiqarish va yangilash funksiyasi (b)
function b() {
  var c = document.getElementById('public-menu-grid');
  var d = document.getElementById('admin-menu-tbody');
  
  var e = '';
  var f = '';
  
  // Oddiy for sikli orqali menyuni shakllantirish
  for (var i = 0; i < a.length; i++) {
    // Asosiy sayt menyusi kartalari uchun html
    e += '<div class="menu-card">' +
           '<div class="menu-image-container"><img src="' + a[i].image + '"></div>' +
           '<div class="menu-card-body">' +
             '<h3>' + a[i].name + '</h3>' +
             '<p>' + a[i].description + '</p>' +
             '<div class="menu-card-footer">' +
               '<span class="price">' + a[i].price + ' so\'m</span>' +
               '<button class="btn-order" onclick="buyurtma(\'' + a[i].name + '\')">Buyurtma</button>' +
             '</div>' +
           '</div>' +
         '</div>';
         
    // Admin panel ichidagi jadvalga tahrirlash va o'chirish tugmalari qo'shildi
    f += '<tr>' +
           '<td><img src="' + a[i].image + '" style="width:50px; height:50px; border-radius:6px; object-fit:cover;"></td>' +
           '<td><h4>' + a[i].name + '</h4></td>' +
           '<td><p>' + a[i].description + '</p></td>' +
           '<td><span class="table-price-tag">' + a[i].price + ' so\'m</span></td>' +
           '<td>' +
             '<button style="background:#2ecc71; color:white; padding:6px 12px; border-radius:6px; font-size:13px; font-weight:500; border:none; cursor:pointer; margin-right:5px;" onclick="tahrirlaTaom(' + a[i].id + ')">Tahrirlash</button>' +
             '<button class="btn-delete" onclick="ochirTaom(' + a[i].id + ')">O\'chirish</button>' +
           '</td>' +
         '</tr>';
  }
  
  if (c) c.innerHTML = e;
  if (d) d.innerHTML = f;
}

// Tahrirlash tugmasi bosilganda ma'lumotlarni inputga chiqarish
function tahrirlaTaom(id) {
  for (var i = 0; i < a.length; i++) {
    if (a[i].id === id) {
      document.getElementById('food-edit-id').value = a[i].id;
      document.getElementById('food-name').value = a[i].name;
      document.getElementById('food-price').value = a[i].price;
      document.getElementById('food-desc').value = a[i].description;
      document.getElementById('food-image').value = a[i].image;
      
      // Formani tahrirlash rejimiga o'tkazish
      document.getElementById('admin-form-title').innerText = 'Taomni Tahrirlash';
      document.getElementById('submit-food-btn').innerText = 'Saqlash';
      document.getElementById('admin-mode-indicator').style.display = 'inline-block';
      document.getElementById('cancel-edit-btn').style.display = 'inline-block';
      break;
    }
  }
}

// Admin panelda taom qo'shish yoki tahrirlanganini saqlash funksiyasi
function handleAddFood(event) {
  event.preventDefault();
  var editId = document.getElementById('food-edit-id').value;
  var nomi = document.getElementById('food-name').value;
  var narxi = document.getElementById('food-price').value;
  var tarif = document.getElementById('food-desc').value;
  var rasm = document.getElementById('food-image').value;
  
  if (editId) {
    // Agar editId bo'lsa - tahrirlaymiz
    for (var i = 0; i < a.length; i++) {
      if (a[i].id == editId) {
        a[i].name = nomi;
        a[i].price = narxi;
        a[i].description = tarif;
        a[i].image = rasm;
        break;
      }
    }
    alert('Taom muvaffaqiyatli yangilandi!');
  } else {
    // Aks holda yangi taom qo'shamiz
    var yangi = {
      id: Date.now(),
      name: nomi,
      price: narxi,
      description: tarif,
      image: rasm
    };
    a.push(yangi);
    alert('Yangi taom muvaffaqiyatli qo\'shildi!');
  }
  
  resetAdminForm();
  b(); // Menyuni yangilash
}

// Formani tozalash va eski holiga keltirish
function resetAdminForm() {
  document.getElementById('food-edit-id').value = '';
  document.getElementById('food-name').value = '';
  document.getElementById('food-price').value = '';
  document.getElementById('food-desc').value = '';
  document.getElementById('food-image').value = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';
  
  document.getElementById('admin-form-title').innerText = 'Yangi Taom Qo\'shish';
  document.getElementById('submit-food-btn').innerText = 'Qo\'shish';
  document.getElementById('admin-mode-indicator').style.display = 'none';
  document.getElementById('cancel-edit-btn').style.display = 'none';
}

// Admin panelda taomni o'chirish funksiyasi
function ochirTaom(id) {
  var vaqtincha = [];
  for (var i = 0; i < a.length; i++) {
    if (a[i].id !== id) {
      vaqtincha.push(a[i]);
    }
  }
  a = vaqtincha;
  resetAdminForm();
  b();
}

// Buyurtma berish tugmasi
function buyurtma(nomi) {
  alert(nomi + ' uchun buyurtmangiz qabul qilindi! Yoqimli ishtaha!');
}

// Admin tizimiga kirish (Login/Parol: admin)
function handleLogin(event) {
  event.preventDefault();
  var u = document.getElementById('username').value;
  var p = document.getElementById('password').value;
  
  if (u === 'admin' && p === 'admin') {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'block';
    document.getElementById('login-error').style.display = 'none';
  } else {
    document.getElementById('login-error').style.display = 'block';
  }
}

// Navigatsiya funksiyalari
function toggleMenu() {
  var m = document.getElementById('mobile-menu');
  m.style.display = (m.style.display === 'flex') ? 'none' : 'flex';
}

function ochContact() {
  document.getElementById('a').style.display = 'none';
  document.getElementById('admin-view').style.display = 'none';
  document.getElementById('c').style.display = 'block';
  window.scrollTo(0, 0);
}

function yopContact() {
  document.getElementById('c').style.display = 'none';
  document.getElementById('a').style.display = 'block';
  window.scrollTo(0, 0);
}

function showAdmin() {
  document.getElementById('a').style.display = 'none';
  document.getElementById('c').style.display = 'none';
  document.getElementById('admin-view').style.display = 'block';
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('admin-panel').style.display = 'none';
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  document.getElementById('login-error').style.display = 'none';
  resetAdminForm();
  window.scrollTo(0, 0);
}

function logout() {
  document.getElementById('admin-view').style.display = 'none';
  document.getElementById('c').style.display = 'none';
  document.getElementById('a').style.display = 'block';
  window.scrollTo(0, 0);
}