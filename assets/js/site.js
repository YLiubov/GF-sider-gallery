// Главная переменная
let slideIndex = 1;
// Эй, функция, покажи картинку номер 1
showSlide(slideIndex);

// кнопки
// Найди кнопку «назад», Если по ней кликнули, то -1 = шаг назад
document.querySelector(".prev").addEventListener("click", () => changeSlide(-1));
// 1 = шаг вперёд
document.querySelector(".next").addEventListener("click", () => changeSlide(1));

// Возьми текущий номер картинки
// добавь к нему n
// и покажи новую картинку
function changeSlide(n) {
  showSlide(slideIndex += n);
}

// Это сердце карусели 
// Она решает:
// какую картинку показать
// какие спрятать
function showSlide(n) {
// Представь коробку со всеми картинками:
  const slides = document.querySelectorAll(".slide");

// Если ушли дальше последней картинки → вернись к первой.
    if (n > slides.length) slideIndex = 1;
// Если ушли «в минус» → прыгни на последнюю.
    if (n < 1) slideIndex = slides.length;
// Все картинки становятся невидимыми.
  slides.forEach(slide => slide.style.display = "none");
// Почему -1?
// Потому что:
// люди считают с 1
// компьютер считает с 0
  slides[slideIndex - 1].style.display = "block";
}

// Повторяй это каждые 5000 миллисекунд
// (10000 = 10 секунд)
setInterval(() => {
  changeSlide(1);
}, 10000);