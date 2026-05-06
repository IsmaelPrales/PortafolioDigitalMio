function openViewer(url) {
  const overlay = document.getElementById('viewer-overlay');
  document.getElementById('viewer-frame').src = url;
  overlay.style.display = 'flex';
}

function closeViewer() {
  const overlay = document.getElementById('viewer-overlay');
  overlay.style.display = 'none';
  document.getElementById('viewer-frame').src = '';
}

// Cerrar con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeViewer();
});
