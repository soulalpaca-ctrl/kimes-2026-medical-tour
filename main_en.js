/* main_en.js — English page PDF & scroll effects */

function downloadPDF() {
  const btn = document.getElementById('pdfDownload');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<img src="https://cdn-icons-png.flaticon.com/512/337/337946.png" alt="PDF" class="pdf-icon" /> Generating...';
  btn.disabled = true;

  const element = document.getElementById('pdfContent');
  const opt = {
    margin: [10, 12, 10, 12],
    filename: 'KIMES2026_Mongolia_Medical_Tour_EN.pdf',
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: { scale: 2, useCORS: true, logging: false, letterRendering: true, allowTaint: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf().set(opt).from(element).save()
    .then(() => { btn.innerHTML = originalText; btn.disabled = false; })
    .catch(() => { btn.innerHTML = originalText; btn.disabled = false; });
}

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 80 ? '0 2px 20px rgba(0,0,0,0.12)' : 'none';
}, { passive: true });

const revealEls = document.querySelectorAll(
  '.stat-card, .sched-item, .target-card, .notes-list li, .dl-item, .hosp-info-wrap'
);
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.6s ease ${(i % 6) * 0.08}s, transform 0.6s ease ${(i % 6) * 0.08}s`;
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = '.revealed { opacity: 1 !important; transform: none !important; }';
  document.head.appendChild(style);
});
