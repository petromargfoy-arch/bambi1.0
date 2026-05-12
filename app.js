/* ── Casona Jaidi – app.js ──────────────────────────────────
   Lógica de la página web.
   Los datos vienen de config.js (cargado antes en el HTML).
─────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  iniciarNavbar();
  renderHeroStats();
  renderMenu();
  renderEspeciales();
  renderHorarios();
  renderRedes();
  renderWhatsappLinks();
  iniciarAnimaciones();
});

/* ── Navbar scroll + toggle móvil ────────────────────────── */
function iniciarNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle?.addEventListener('click', () => {
    links.classList.toggle('abierto');
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('abierto'));
  });
}

/* ── Stats del hero ───────────────────────────────────────── */
function renderHeroStats() {
  const container = document.getElementById('hero-stats');
  if (!container) return;
  const stats = [
    { num: '15+', label: 'años de tradición' },
    { num: '100%', label: 'recetas caseras' },
    { num: '🏆', label: 'sabor de Sogamoso' },
  ];
  container.innerHTML = stats.map(s => `
    <div class="hero-stat">
      <strong>${s.num}</strong>
      <span>${s.label}</span>
    </div>
  `).join('');
}

/* ── Renderizar menú ──────────────────────────────────────── */
function renderMenu() {
  renderFiltros();
  renderProductos('todo');
}

function renderFiltros() {
  const container = document.getElementById('menu-filtros');
  if (!container) return;
  container.innerHTML = CATEGORIAS.map((cat, i) => `
    <button class="filtro-btn ${i === 0 ? 'activo' : ''}"
            onclick="filtrarMenu('${cat.id}', this)">
      ${cat.nombre}
    </button>
  `).join('');
}

function filtrarMenu(categoriaId, btn) {
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  renderProductos(categoriaId);
}

function renderProductos(categoriaId) {
  const container = document.getElementById('menu-grid');
  if (!container) return;

  const lista = PRODUCTOS.filter(p =>
    p.disponible && (categoriaId === 'todo' || p.categoria === categoriaId)
  );

  if (lista.length === 0) {
    container.innerHTML = `<p class="text-center" style="grid-column:1/-1;color:var(--gris);padding:2rem">
      No hay productos en esta categoría por ahora.
    </p>`;
    return;
  }

  container.innerHTML = lista.map(p => `
    <div class="producto-card">
      ${imagenProducto(p)}
      <div class="producto-body">
        <div class="producto-cat">${nombreCategoria(p.categoria)}</div>
        <div class="producto-nombre">${p.nombre}</div>
        <div class="producto-desc">${p.descripcion}</div>
        ${p.nota ? `<div class="producto-nota">⚠️ ${p.nota}</div>` : ''}
        <div class="producto-footer">
          <div class="producto-precio">
            $${formatPrecio(p.precio)}
            <span>/ ${p.unidad || 'unidad'}</span>
          </div>
          <a href="${whatsappPedido(p)}" target="_blank" class="btn-pedir-mini">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Pedir
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function imagenProducto(p) {
  const emoji = emojiCategoria(p.categoria);
  if (!p.imagen) {
    return `<div class="producto-img-placeholder">${emoji}</div>`;
  }
  return `<img class="producto-img" src="${p.imagen}"
               alt="${p.nombre}"
               onerror="this.outerHTML='<div class=producto-img-placeholder>${emoji}</div>'">`;
}

/* ── Especiales ───────────────────────────────────────────── */
function renderEspeciales() {
  const container = document.getElementById('especiales-grid');
  if (!container) return;

  container.innerHTML = ESPECIALES.map(e => {
    const bg = e.imagen
      ? `background-image:url('${e.imagen}')`
      : `background:linear-gradient(135deg,${e.color || '#8B1A1A'},${e.color || '#C67C30'})`;
    return `
      <div class="especial-card">
        <div class="especial-bg" style="${bg}"></div>
        ${!e.imagen ? `<div class="especial-bg-placeholder" style="${bg}">🍽️</div>` : ''}
        <div class="especial-overlay"></div>
        <div class="especial-body">
          <h3>${e.titulo}</h3>
          <p>${e.descripcion}</p>
          <div class="especial-disp">🕐 ${e.disponibilidad}</div>
        </div>
      </div>
    `;
  }).join('');
}

/* ── Horarios en el footer ────────────────────────────────── */
function renderHorarios() {
  const container = document.getElementById('footer-horarios');
  if (!container) return;
  container.innerHTML = NEGOCIO.horarios.map(h => `
    <li><span>📅</span><span><strong>${h.dia}</strong><br>${h.hora}</span></li>
  `).join('');
}

/* ── Redes sociales ───────────────────────────────────────── */
function renderRedes() {
  const container = document.getElementById('redes-sociales');
  if (!container) return;
  const redes = [
    { url: NEGOCIO.instagram, icono: '📸', nombre: 'Instagram' },
    { url: NEGOCIO.facebook,  icono: '👥', nombre: 'Facebook'  },
    { url: NEGOCIO.tiktok,    icono: '🎵', nombre: 'TikTok'    },
  ].filter(r => r.url);

  if (redes.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = redes.map(r => `
    <a href="${r.url}" target="_blank" class="red-btn" title="${r.nombre}">${r.icono}</a>
  `).join('');
}

/* ── Links de WhatsApp ────────────────────────────────────── */
function renderWhatsappLinks() {
  const num = NEGOCIO.whatsapp;
  const msg = encodeURIComponent('¡Hola! Vi su menú en la página y quiero hacer un pedido 🍽️');
  const url = `https://wa.me/${num}?text=${msg}`;

  document.querySelectorAll('[data-wa]').forEach(el => {
    el.href = url;
  });

  document.querySelectorAll('[data-tel]').forEach(el => {
    el.href = `tel:${NEGOCIO.telefono}`;
    el.textContent = NEGOCIO.telefono;
  });

  document.querySelectorAll('[data-dir]').forEach(el => {
    el.textContent = NEGOCIO.direccion;
  });

  document.querySelectorAll('[data-nombre]').forEach(el => {
    el.textContent = NEGOCIO.nombre;
  });
}

function whatsappPedido(producto) {
  const num = NEGOCIO.whatsapp;
  const msg = encodeURIComponent(`¡Hola! Quiero pedir: *${producto.nombre}* ($${formatPrecio(producto.precio)} c/u). ¿Me puede confirmar disponibilidad? 🙏`);
  return `https://wa.me/${num}?text=${msg}`;
}

/* ── Helpers ──────────────────────────────────────────────── */
/* ── Animaciones de scroll con IntersectionObserver ──────── */
function iniciarAnimaciones() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

  // Animar las tarjetas del menú cuando aparecen
  const gridObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.producto-card').forEach((card, i) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(24px)';
          setTimeout(() => {
            card.style.transition = 'opacity .5s ease, transform .5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 80);
        });
        gridObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  const grid = document.getElementById('menu-grid');
  if (grid) gridObserver.observe(grid);
}

function formatPrecio(n) {
  if (typeof n === 'string') return n;
  return Number(n).toLocaleString('es-CO');
}

function nombreCategoria(id) {
  const cat = CATEGORIAS.find(c => c.id === id);
  return cat ? cat.nombre : id;
}

function emojiCategoria(id) {
  const mapa = {
    empanadas:          '🥟',
    tamales:            '🌿',
    lechonas:           '🍖',
    bebidas:            '🥤',
    'bebidas-calientes':'☕',
    otros:              '🍽️',
  };
  return mapa[id] || '🍽️';
}
