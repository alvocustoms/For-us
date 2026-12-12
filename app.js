const search = document.querySelector('#search');
search?.addEventListener('input', () => {
  const q = search.value.trim();
  document.querySelector('.empty h3').textContent = q ? `No results for “${q}” yet` : 'Your local stores will appear here';
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
