
const searchBtn = document.getElementById('searchBtn');
const searchForm = document.getElementById('searchForm');
const searchInput = document.querySelector('.search__input');

searchBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    searchForm.classList.toggle('active');
    searchInput.focus();
});

searchForm.addEventListener('click', (event) => {
    event.stopPropagation();
});

// ---------------------------


const swiper = new Swiper('.mySwiper', {
  
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true, 

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    renderBullet: function (index, className) {
      return `<span class="page-num ${className}">${index + 1}</span>`;
    },
  },

  autoplay: {
    delay: 3000,         
    disableOnInteraction: false, 
  },
});