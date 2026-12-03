'use strict';

// Ініціалізація плагінів після побудови DOM (ЛР №10)
document.addEventListener('DOMContentLoaded', () => {
  // Слайдер відгуків
  new Swiper('.reviews-swiper', {
    loop: true,
    spaceBetween: 30,
    speed: 600,
    grabCursor: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.reviews-swiper .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.reviews-next',
      prevEl: '.reviews-prev',
    },
    a11y: {
      prevSlideMessage: 'Попередній відгук',
      nextSlideMessage: 'Наступний відгук',
      paginationBulletMessage: 'Перейти до відгуку {{index}}',
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // Галерея збірок: фото в один рядок, перемикаються стрілками, свайпом або автоматично
  new Swiper('.gallery-swiper', {
    loop: true,
    spaceBetween: 16,
    speed: 600,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.gallery-swiper .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.gallery-next',
      prevEl: '.gallery-prev',
    },
    a11y: {
      prevSlideMessage: 'Попереднє фото',
      nextSlideMessage: 'Наступне фото',
      paginationBulletMessage: 'Перейти до фото {{index}}',
    },
    breakpoints: {
      320: { slidesPerView: 1.15 },
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // Повноекранний перегляд фото галереї
  Fancybox.bind("[data-fancybox='nexpc-gallery']", {
    Carousel: {
      Transition: 'fade',
    },
    Images: {
      Panzoom: {
        maxScale: 3,
      },
    },
  });

  // Ефект друку в Hero
  new Typed('#typed-text', {
    strings: [
      'Для ігор у 4K без лагів',
      'Для монтажу та 3D-рендеру',
      'Для роботи й навчання',
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 1500,
    loop: true,
  });
});
