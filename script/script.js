
// const navbarToggle = document.querySelector('.navbar-toggle');
// const navbarMenu = document.querySelector('.navbar-menu');

// navbarToggle.addEventListener('click', () => {
//   navbarToggle.classList.toggle('active');
//   navbarMenu.classList.toggle('active');
// });

// const toggleBtn = document.getElementById("theme-toggle");
// toggleBtn.addEventListener("click", () => {
//   const isDark = document.body.classList.toggle("dark-theme");

//   // Agar ab dark mode on ho gaya, to sun icon dikhao
//   if (isDark) {
//     toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
//     toggleBtn.style.color = "white"
//     body.style.transition = "0.5s ease";


//   } else {
//     toggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
//     toggleBtn.style.color = "black"
//     body.style.transition = "0.5s ease";

//   }
// });


    // Navbar Toggle
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');

    navbarToggle.addEventListener('click', () => {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
    });

    // Theme Toggle - Both buttons
    const toggleBtnDesktop = document.querySelector("#theme-toggle.desktop-theme");
    const toggleBtnMobile = document.querySelector("#theme-toggle.mobile-theme");
    const body = document.body;

    function toggleTheme() {
      const isDark = body.classList.toggle("dark-theme");

      const iconHTML = isDark
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;

      const color = isDark ? "white" : "black";

      if (toggleBtnDesktop) {
        toggleBtnDesktop.innerHTML = iconHTML;
        toggleBtnDesktop.style.color = color;
      }

      if (toggleBtnMobile) {
        toggleBtnMobile.innerHTML = iconHTML;
        toggleBtnMobile.style.color = isDark ? "white" : "white";
      }
    }

    if (toggleBtnDesktop) {
      toggleBtnDesktop.addEventListener("click", toggleTheme);
    }

    if (toggleBtnMobile) {
      toggleBtnMobile.addEventListener("click", toggleTheme);
    }

    // Close menu when clicking outside (mobile)
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        if (!navbarToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
          navbarMenu.classList.remove('active');
          navbarToggle.classList.remove('active');
        }
      }
    });

const products = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      starts: 40,
      count: 90
    },
    priceCent: 1078,
    keywords: [
      "socks",
      "sports",
      "apparel"
    ]
  }, {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      starts: 40,
      count: 90
    },
    priceCent: 1078,
    keywords: [
      "socks",
      "sports",
      "apparel"
    ]
  }, {
    id: "ejshfei-7487-dfj48rf-4545jfd-4343",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      starts: 50,
      count: 45
    },
    priceCent: 2197,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ]
  }
];