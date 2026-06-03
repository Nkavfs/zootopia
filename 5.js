document.addEventListener('DOMContentLoaded', function() {
 /* Индекс слайда по умолчанию */
 var slideIndex = 1;
 showSlides(slideIndex);
 /* Функция увеличивает индекс на 1, показывает следующий слайд */
 window.plusSlide = function() {
 showSlides(slideIndex += 1);
 }
 /* Функция уменьшает индекс на 1, показывает предыдущий слайд */
 window.minusSlide = function() {
 showSlides(slideIndex -= 1);
 }
 /* Устанавливает текущий слайд */
 window.currentSlide = function(n) {
 showSlides(slideIndex = n);
 }
 /* Основная функция слайдера */
 function showSlides(n) {
 var i;
 var slides = document.getElementsByClassName("item");
 var dots = document.getElementsByClassName("slider-dots_item");

 if (n > slides.length) {
 slideIndex = 1
 }
 if (n < 1) {
 slideIndex = slides.length
 }

 for (i = 0; i < slides.length; i++) {
 slides[i].style.display = "none";
 }
 for (i = 0; i < dots.length; i++) {
 dots[i].className = dots[i].className.replace(" active", "");
 }

 slides[slideIndex - 1].style.display = "block";
 dots[slideIndex - 1].className += " active";
 }
});