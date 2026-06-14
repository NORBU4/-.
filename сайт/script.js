// script.js

document.addEventListener('DOMContentLoaded', function() {
   // Получаем параметры из URL (?zone=a1&location=Детский центр «Сказка»)
   const urlParams = new URLSearchParams(window.location.search);
   const zone = urlParams.get('zone');
   const location = urlParams.get('location');
   const date = urlParams.get('date') || 'Дата не указана';

   // Находим поля формы по их ID
   const locationField = document.getElementById('location-field');
   const zoneField = document.getElementById('zone-field');
   const dateField = document.getElementById('date-field');

   // Заполняем поля формы данными из URL
   if (location) locationField.value = location;
   if (date) dateField.value = date; // Заполняем дату

   if (zone === 'a1') {
      zoneField.value = 'A1 (VIP)';
   } else if (zone === 'b2') {
      zoneField.value = 'B2 (Стандарт)';
   }
});