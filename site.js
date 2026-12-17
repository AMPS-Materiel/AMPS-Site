const category = document.querySelector('#categorie');
const message = document.querySelector('#message');
let suggestion = '';
for (const link of document.querySelectorAll('[data-category], [data-model]')) {
  link.addEventListener('click', () => {
    category.value = link.dataset.category || 'Recherche de machine';
    if (!message.value.trim() || message.value === suggestion) {
      suggestion = link.dataset.model ? 'Bonjour, le modèle ' + link.dataset.model + ' est-il toujours disponible ?' : '';
      message.value = suggestion;
    }
  });
}
