const mediaConfig = {
  s1: {
    mode: 'pc',
    pc: [
      { src: 'assets/0_login_pc.jpg', cap: 'Acceso Web Corporativo (PC)' },
      { src: 'assets/0_login_cel.jpg', cap: 'Acceso Móvil (Cédula / PIN)', phone: true }
    ],
    cel: [
      { src: 'assets/0_login_cel.jpg', cap: 'Acceso Móvil (Cédula / PIN)', phone: true },
      { src: 'assets/0_login_pc.jpg', cap: 'Acceso Web Corporativo (PC)' }
    ]
  },
  s2: {
    mode: 'pc',
    pc: [
      { src: 'assets/1_indicadores_pc_1.png', cap: 'Cumplimiento, Ritmo Diario y Balance (PC)' },
      { src: 'assets/1_indicadores_pc_2.png', cap: 'Desempeño por Área y Planes de Acción (PC)' }
    ],
    cel: [
      { src: 'assets/1_indicadores_cel_1.jpg', cap: 'Cumplimiento y Selector de Semana (Celular)', phone: true },
      { src: 'assets/1_indicadores_cel_2.jpg', cap: 'Balance y Desempeño por Área (Celular)', phone: true },
      { src: 'assets/1_indicadores_cel_3.jpg', cap: 'Resumen de Planes de Acción (Celular)', phone: true }
    ]
  },
  s3: {
    mode: 'pc',
    pc: [
      { src: 'assets/2_asignacion_pc_1.png', cap: 'Paso 1: Modalidad, Planta y Responsable (PC)' },
      { src: 'assets/2_asignacion_pc_2.png', cap: 'Paso 2: Frecuencia, Días y Alerta de Cruce (PC)' },
      { src: 'assets/2_asignacion_pc_3.png', cap: 'Paso 3: Checklist de Subtareas y Envío (PC)' }
    ],
    cel: [
      { src: 'assets/2_asignacion_cel_1.jpg', cap: 'Paso 1: Qué y Quién (Celular)', phone: true },
      { src: 'assets/2_asignacion_cel_2.jpg', cap: 'Paso 2: Horario y Bloqueo de Cruce (Celular)', phone: true },
      { src: 'assets/2_asignacion_cel_3.jpg', cap: 'Paso 2: Frecuencia y Días en 1 Fila (Celular)', phone: true },
      { src: 'assets/2_asignacion_cel_4.jpg', cap: 'Paso 3: Subtareas y Envío (Celular)', phone: true }
    ]
  },
  s4: {
    mode: 'pc',
    pc: [
      { src: 'assets/3_actividades_pc_1.png', cap: 'Tablero Mi Día con Progreso y Filtros (PC)' },
      { src: 'assets/4_planes_actividad_pc.png', cap: 'Detalle de Ejecución: Subtareas + Planes (PC)' }
    ],
    cel: [
      { src: 'assets/3_actividades_cel_1.jpg', cap: 'Tablero Mi Día (Celular)', phone: true },
      { src: 'assets/4_planes_actividad_cel.jpg', cap: 'Detalle de Ejecución (Celular)', phone: true }
    ]
  },
  s5: {
    mode: 'pc',
    pc: [
      { src: 'assets/4_planes_actividad_pc.png', cap: 'Historial de Planes Abajo dentro de la Actividad (PC)' },
      { src: 'assets/4_plan_modal_pc.png', cap: 'Formulario de Nuevo Plan de Acción (PC)' },
      { src: 'assets/4_planes_lista_pc.png', cap: 'Tablero Consolidado de Planes (PC)' }
    ],
    cel: [
      { src: 'assets/4_planes_actividad_cel.jpg', cap: 'Actividad con Botón + Nuevo Plan (Celular)', phone: true },
      { src: 'assets/4_plan_modal_cel.jpg', cap: 'Formulario Nuevo Plan (Celular)', phone: true },
      { src: 'assets/4_planes_lista_cel.jpg', cap: 'Tablero de Planes con Candado Cumplido (Celular)', phone: true }
    ]
  },
  s6: {
    mode: 'pc',
    pc: [
      { src: 'assets/4_planes_actividad_pc.png', cap: 'Estructura Unificada: Notas + Subtareas + Nuevo Plan + Historial Abajo' },
      { src: 'assets/4_plan_modal_pc.png', cap: 'Creación Inmediata de Plan durante la Reunión' }
    ],
    cel: [
      { src: 'assets/4_planes_actividad_cel.jpg', cap: 'Vista Unificada en Celular', phone: true },
      { src: 'assets/4_plan_modal_cel.jpg', cap: 'Registro de Plan en Celular', phone: true }
    ]
  },
  s7: {
    mode: 'pc',
    pc: [
      { src: 'assets/flujo_completo_track60.png', cap: 'Diagrama de Flujo Completo TRACK60 (Clic para ampliar)' }
    ],
    cel: []
  }
};

const indices = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0, s6: 0, s7: 0 };

// Si abre desde móvil, priorizar vista celular donde exista
if (window.innerWidth <= 768) {
  Object.keys(mediaConfig).forEach((k) => {
    if (mediaConfig[k].cel && mediaConfig[k].cel.length > 0) {
      mediaConfig[k].mode = 'cel';
    }
  });
  document.querySelectorAll('.device-switch').forEach((sw) => {
    const btns = sw.querySelectorAll('.dev-btn');
    if (btns.length === 2) {
      btns[0].classList.remove('active');
      btns[1].classList.add('active');
    }
  });
}

function renderShowcase(key) {
  const container = document.getElementById(`showcase-${key}`);
  if (!container) return;
  const cfg = mediaConfig[key];
  const list = (cfg[cfg.mode] && cfg[cfg.mode].length) ? cfg[cfg.mode] : cfg.pc;
  if (!list.length) return;

  const idx = Math.min(indices[key] || 0, list.length - 1);
  indices[key] = idx;
  const item = list[idx];
  const safeCap = item.cap.replace(/'/g, "\\'");

  container.innerHTML = `
    <div class="showcase-bar">
      <div class="showcase-caption">${item.cap}</div>
      ${list.length > 1 ? `
        <div class="showcase-controls">
          <button class="car-btn" onclick="stepShowcase('${key}', -1)">◀</button>
          <span class="car-count">${idx + 1} / ${list.length}</span>
          <button class="car-btn" onclick="stepShowcase('${key}', 1)">▶</button>
        </div>
      ` : ''}
    </div>
    <div class="showcase-frame ${item.phone ? 'phone-mode' : ''}" onclick="openLightboxSrc('${item.src}', '${safeCap}')">
      <img src="${item.src}" alt="${item.cap}" />
    </div>
    ${list.length > 1 ? `
      <div class="thumb-strip">
        ${list.map((it, i) => `
          <button class="thumb-btn ${i === idx ? 'active' : ''}" onclick="selectShowcase('${key}', ${i})">
            ${i + 1}. ${it.cap.replace(/ \((PC|Celular)\)/, '')}
          </button>
        `).join('')}
      </div>
    ` : ''}
  `;
}

function stepShowcase(key, delta) {
  const cfg = mediaConfig[key];
  const list = (cfg[cfg.mode] && cfg[cfg.mode].length) ? cfg[cfg.mode] : cfg.pc;
  indices[key] = (indices[key] + delta + list.length) % list.length;
  renderShowcase(key);
}

function selectShowcase(key, idx) {
  indices[key] = idx;
  renderShowcase(key);
}

function setMode(key, mode, btn) {
  const parent = btn.closest('.device-switch');
  parent.querySelectorAll('.dev-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  mediaConfig[key].mode = mode;
  indices[key] = 0;
  renderShowcase(key);
}

const slides = Array.from(document.querySelectorAll('.slide'));
const navPills = document.getElementById('navPills');
let current = 0;

slides.forEach((s, idx) => {
  const btn = document.createElement('button');
  btn.className = 'nav-pill' + (idx === 0 ? ' active' : '');
  btn.textContent = s.dataset.title;
  btn.onclick = () => goToSlide(idx);
  navPills.appendChild(btn);
});

function goToSlide(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === current);
    if (i === current) s.scrollTop = 0;
  });
  Array.from(navPills.children).forEach((p, i) => {
    p.classList.toggle('active', i === current);
    if (i === current) p.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
  document.getElementById('slideCounter').textContent = `${current + 1} / ${slides.length}`;
  document.getElementById('progressFill').style.width = `${((current + 1) / slides.length) * 100}%`;
  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').disabled = current === slides.length - 1;
}

function changeSlide(delta) {
  goToSlide(current + delta);
}

function openLightboxSrc(src, cap) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCap').textContent = cap;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox(e, force = false) {
  if (force || e.target.id === 'lightbox') {
    document.getElementById('lightbox').classList.remove('open');
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

document.addEventListener('keydown', (e) => {
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox(e, true);
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') changeSlide(1);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') changeSlide(-1);
});

Object.keys(mediaConfig).forEach(renderShowcase);
goToSlide(0);
