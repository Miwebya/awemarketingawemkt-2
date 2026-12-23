// El enlace abre la imagen sola si el navegador no tiene dialog.
const enlaces = document.querySelectorAll('a[data-mw-galeria]');
if (enlaces.length && typeof HTMLDialogElement !== 'undefined') {
  const dialogo = document.createElement('dialog');
  dialogo.className = 'mw-galeria';
  dialogo.setAttribute('aria-label', 'Foto ampliada');
  const cerrar = document.createElement('button');
  cerrar.type = 'button';
  cerrar.textContent = 'Cerrar';
  dialogo.append(cerrar);
  document.body.append(dialogo);
  if (typeof dialogo.showModal === 'function') {
    let anterior;
    for (const enlace of enlaces) enlace.addEventListener('click', (e) => {
      e.preventDefault();
      anterior = enlace;
      const imagen = document.createElement('img');
      imagen.src = enlace.href;
      imagen.alt = enlace.querySelector('img')?.alt || '';
      cerrar.before(imagen);
      dialogo.showModal();
      cerrar.focus();
    });
    cerrar.addEventListener('click', () => dialogo.close());
    dialogo.addEventListener('close', () => {
      dialogo.querySelector('img')?.remove();
      anterior?.focus();
    });
    dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
  }
}
