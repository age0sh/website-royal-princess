document.addEventListener('DOMContentLoaded', function () {
        const menuToggle = document.getElementById('menu-toggle');
        const menuItems = document.getElementById('MenuItems');
      
        menuToggle.addEventListener('click', function () {
          menuItems.classList.toggle('active');
        });
      });

// js.js

// Seleccionamos todos los botones con la clase 'pedir_camion'
const botonesWhatsApp = document.querySelectorAll('.pedir_camion');

// Número y mensaje predeterminados
const numeroWhatsApp = '5213318911789'; // 52 (México) + 1 (móvil) + lada 33 + número
const mensaje = encodeURIComponent('Hola, quiero solicitar información para un viaje.');

// Agregamos evento a cada botón
botonesWhatsApp.forEach(boton => {
  boton.addEventListener('click', () => {
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, '_blank');
  });
});