// Бургер-меню
const burger = document.getElementById('burger');
const navWrapper = document.getElementById('navWrapper');

burger.addEventListener('click', () => {
   burger.classList.toggle('active');
   navWrapper.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav__link').forEach(link => {
   link.addEventListener('click', () => {
      burger.classList.remove('active');
      navWrapper.classList.remove('active');
   });
});

// Переключение темы
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-toggle__icon');

// Проверяем сохранённую тему
if (localStorage.getItem('theme') === 'dark') {
   document.body.classList.add('dark');
   themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
   document.body.classList.toggle('dark');
   
   if (document.body.classList.contains('dark')) {
      themeIcon.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
   } else {
      themeIcon.textContent = '🌙';
      localStorage.setItem('theme', 'light');
   }
});

// Фильтрация стека
const filterBtns = document.querySelectorAll('.filter-btn');
const stackCards = document.querySelectorAll('.stack-card');

filterBtns.forEach(btn => {
   btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      stackCards.forEach(card => {
         const category = card.getAttribute('data-category');
         
         if (filter === 'all' || category === filter) {
            card.classList.remove('hidden');
         } else {
            card.classList.add('hidden');
         }
      });
   });
});