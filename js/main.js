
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
    nextEl: '.slider .swiper-button-next',
    prevEl: '.slider .swiper-button-prev',
  },

  pagination: {
    el: '.slider .swiper-pagination',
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

//---------------------- 

new Swiper('.swiper-article', {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

    navigation: {
      nextEl: '.article-nav .swiper-button-next',
      prevEl: '.article-nav .swiper-button-prev',
    },
});


new Swiper('.my-swiper', {
  
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true, 

  navigation: {
    nextEl: '.my-swiper .swiper-button-next',
    prevEl: '.my-swiper .swiper-button-prev',
  },

  pagination: {
    el: '.my-swiper .footer__pagination',
    clickable: true,
    renderBullet: function (index, className) {
      return `<span class="page-nums ${className}">${index + 1}</span>`;
    },
  },

  autoplay: {
    delay: 3000,         
    disableOnInteraction: false, 
  },
});