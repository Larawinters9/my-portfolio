// ---------- Nav toggle (mobile) ----------
const navToggle = document.getElementById('navToggle');
const layersPanel = document.getElementById('layersPanel');
if(navToggle && layersPanel){
  navToggle.addEventListener('click', () => layersPanel.classList.toggle('open'));
}

// ---------- Active layer highlight ----------
// On the homepage: highlight based on which section is in view.
// On category pages: the active item is already marked with class="active" in the HTML.
const sections = document.querySelectorAll('main section[id]');
const layerItems = document.querySelectorAll('.layer-item');
if(sections.length && document.body.dataset.page === 'home'){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        layerItems.forEach(item => item.classList.remove('active'));
        const active = document.querySelector(`.layer-item[data-target="${entry.target.id}"]`);
        if(active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}
layerItems.forEach(item => {
  item.addEventListener('click', () => { layersPanel.classList.remove('open'); });
});

// ---------- Gallery rendering + lightbox ----------
// Each category page defines a global `artworks` array before loading this script.
function renderGallery(){
  const grid = document.getElementById('galleryGrid');
  if(!grid || typeof artworks === 'undefined') return;

  artworks.forEach((art) => {
    const card = document.createElement('div');
    card.className = 'art-card';
    const thumbContent = art.image
      ? `<img src="${art.image}" alt="${art.name}">`
      : `Replace with your artwork<br>(${art.name})`;
    card.innerHTML = `
      <div class="art-thumb">${thumbContent}</div>
      <div class="art-meta">
        <span class="art-name">${art.name}</span>
        <span class="art-year">${art.year}</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(art));
    grid.appendChild(card);
  });
}

function openLightbox(art){
  const lightbox = document.getElementById('lightbox');
  const lightboxThumb = document.getElementById('lightboxThumb');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  const fullImage = art.image
    ? `<img src="${art.image}" alt="${art.name}">`
    : `Replace with full-size artwork`;
  lightboxThumb.innerHTML = `<button class="lightbox-close" id="lightboxClose">×</button>${fullImage}`;
  lightboxTitle.textContent = `${art.name} — ${art.medium}`;
  lightboxDesc.textContent = art.desc;
  lightbox.classList.add('open');
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
}

const lightboxEl = document.getElementById('lightbox');
if(lightboxEl){
  lightboxEl.addEventListener('click', (e) => { if(e.target === lightboxEl) lightboxEl.classList.remove('open'); });
}

renderGallery();
