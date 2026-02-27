// Masonry básico para ajustar la altura de cada grid item según su contenido
const gallery = document.querySelector(".gallery");
const rowHeight = parseInt(window.getComputedStyle(gallery).getPropertyValue('grid-auto-rows'));
const rowGap = parseInt(window.getComputedStyle(gallery).getPropertyValue('gap'));

function resizeAllGridItems() {
  const allItems = gallery.querySelectorAll("img");
  allItems.forEach(item => {
    const rowSpan = Math.ceil((item.getBoundingClientRect().height + rowGap) / (rowHeight + rowGap));
    item.style.gridRowEnd = "span " + rowSpan;
  });
}

// Al cargar y al redimensionar ventana
window.addEventListener('load', resizeAllGridItems);
window.addEventListener('resize', resizeAllGridItems);

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const close = document.querySelector(".close");

gallery.querySelectorAll("img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

close.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", e => {
  if (e.target !== lightboxImg && e.target !== close) {
    lightbox.style.display = "none";
  }
});