/* =====================================================
   main.js — KIMES 2026 Mongolia Medical Tour
   ===================================================== */

// ── PDF Download ──
function downloadPDF() {
  const btn = document.getElementById('pdfDownload');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<img src="https://cdn-icons-png.flaticon.com/512/337/337946.png" alt="PDF" class="pdf-icon" /> 생성 중...';
  btn.disabled = true;

  const element = document.getElementById('pdfContent');
  const opt = {
    margin: [10, 12, 10, 12],
    filename: 'KIMES2026_Mongolia_Medical_Tour_KO.pdf',
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      letterRendering: true,
      allowTaint: true
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf()
    .set(opt)
    .from(element)
    .save()
    .then(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
    })
    .catch(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
    });
}

// ── Header Scroll Effect ──
const header = document.querySelector('.site-header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  if (currentY > 80) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.12)';
  } else {
    header.style.boxShadow = 'none';
  }
  lastScrollY = currentY;
}, { passive: true });

// ── Scroll Reveal (simple intersection observer) ──
const revealEls = document.querySelectorAll(
  '.stat-card, .sched-item, .target-card, .notes-list li, .dl-item, .hosp-info-wrap'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

// Add initial hidden style
revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.6s ease ${(i % 6) * 0.08}s, transform 0.6s ease ${(i % 6) * 0.08}s`;
  observer.observe(el);
});

// Revealed state
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = '.revealed { opacity: 1 !important; transform: none !important; }';
  document.head.appendChild(style);
});
