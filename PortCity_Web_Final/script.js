const activities = ["Tekne Turu", "Dalış Deneyimi", "Marina Restoranları", "Gün Batımı Yürüyüşü"];
let likeCount = 0;

document.addEventListener("DOMContentLoaded", function () {
  alert("PortCity Tanıtım Sitesine Hoş Geldiniz");

  // footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // theme
  const themes = ["theme-light", "theme-dark"];
  let themeIndex = Number(localStorage.getItem("portcity_theme") || 0);
  if (themeIndex < 0 || themeIndex >= themes.length) themeIndex = 0;

  document.body.classList.remove(...themes);
  document.body.classList.add(themes[themeIndex]);

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      themeIndex = (themeIndex + 1) % themes.length;
      document.body.classList.remove(...themes);
      document.body.classList.add(themes[themeIndex]);
      localStorage.setItem("portcity_theme", themeIndex);
    });
  }

  // menu hover + active
  const links = document.querySelectorAll(".nav-link");
  for (let i = 0; i < links.length; i++) {
    const a = links[i];

    a.addEventListener("mouseover", function () {
      a.dataset.old = a.style.color || "";
      a.style.color = "#3b82f6";
    });

    a.addEventListener("mouseout", function () {
      a.style.color = a.dataset.old || "";
    });

    a.addEventListener("click", function () {
      for (let j = 0; j < links.length; j++) links[j].classList.remove("active");
      a.classList.add("active");
    });
  }

  // load'da aktif sayfayı işaretle
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  links.forEach(function (a) {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === page) a.classList.add("active");
    else a.classList.remove("active");
  });

  // services list + hover info
  const list = document.getElementById("activityList");
  if (list) {
    const desc = {
      "Tekne Turu": "PortCity koylarını keşfedin",
      "Dalış Deneyimi": "Sualtı dünyasını deneyimleyin",
      "Marina Restoranları": "Deniz manzaralı yemek keyfi",
      "Gün Batımı Yürüyüşü": "Sahilde gün batımı yürüyüşü"
    };

    activities.forEach(function (name) {
      const li = document.createElement("li");
      li.className = "activity-item";
      li.textContent = name;

      const tip = document.createElement("div");
      tip.className = "tooltip";
      tip.textContent = desc[name] || "Bilgi yok";
      li.appendChild(tip);

      li.addEventListener("mouseover", function () {
        tip.classList.add("show");
      });
      li.addEventListener("mouseout", function () {
        tip.classList.remove("show");
      });

      list.appendChild(li);
    });
  }

  // like counter (index)
  const likeBtn = document.getElementById("likeBtn");
  const likeSpan = document.getElementById("likeCount");
  if (likeBtn && likeSpan) {
    likeBtn.addEventListener("click", function () {
      likeCount++;
      likeSpan.textContent = likeCount;
    });
  }

  // contact form
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const msg = (document.getElementById("message")?.value || "").trim();

      if (!name || !email || !msg) {
        alert("Lütfen tüm alanları doldurun.");
      } else {
        alert("Mesajınız başarıyla gönderildi");
        form.reset();
      }
    });
  }

  // image toggle (index)
  const img = document.getElementById("heroImage");
  if (img) {
    img.addEventListener("click", function () {
      img.classList.toggle("zoomed");
    });
  }
});
