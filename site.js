
document.addEventListener('DOMContentLoaded', function() {
  
  
  window.filterBooks = function(genre) {
    const books = document.querySelectorAll('.book-item');
    const resetBtn = document.getElementById('reset-btn');
    const catalogTitle = document.getElementById('catalog-title');
    const catalogDesc = document.getElementById('catalog-desc');

    if (genre === 'all') {
      books.forEach(book => book.style.display = 'block');
      resetBtn.style.display = 'none';
      catalogTitle.innerText = 'Каталог книг';
      catalogDesc.innerText = 'Полный список произведений. Нажмите на книгу, чтобы узнать подробнее.';
    } else {
      books.forEach(book => {
        if (book.getAttribute('data-genre') === genre) {
          book.style.display = 'block';
        } else {
          book.style.display = 'none';
        }
      });
      resetBtn.style.display = 'inline-block';
      
      const genreNames = {
        'classic': 'Классика',
        'fantasy': 'Фантастика',
        'detective': 'Детективы',
        'poetry': 'Поэзия',
        'science': 'Научная литература',
        'children': 'Детские книги'
      };
      catalogTitle.innerText = 'Жанр: ' + genreNames[genre];
      catalogDesc.innerText = 'Показаны книги выбранного жанра.';
    }
  };

  
  const form = document.forms['search-form'];

  
  if (form) {
    form.addEventListener('submit', function(event) {
      
      event.preventDefault();

      
      const formData = new FormData(form);
      
      
      const query = formData.get('searchQuery').trim();

      
      console.log('Поисковый запрос:', query);

      
      if (query.length < 2) {
        
        Swal.fire({
          icon: 'error',
          title: 'Ошибка!',
          text: 'Введите хотя бы 2 символа для поиска.',
          confirmButtonColor: '#556b2f'
        });
      } else {
        
        Swal.fire({
          icon: 'success',
          title: 'Ищем в библиотеке...',
          html: 'Вы искали: <b>' + query + '</b><br><br><i>(Данные успешно отправлены в консоль)</i>',
          confirmButtonColor: '#556b2f'
        });
        
        
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});