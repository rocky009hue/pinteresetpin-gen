const seedPrompts = [
  {
    title: 'Pinterest Pin Generator Prompt',
    content:
      'Generate 25 high-converting Pinterest pin title + description pairs for [niche]. Include SEO terms, emotional hook, and CTA.'
  },
  {
    title: 'Short-form Script Engine',
    content:
      'Write 10 TikTok script ideas around [topic], each with hook, conflict, and payoff. Keep each under 20 seconds.'
  }
];

const state = {
  prompts: JSON.parse(localStorage.getItem('pv-prompts') || 'null') || seedPrompts,
  isSubscriber: JSON.parse(localStorage.getItem('pv-subscriber') || 'false')
};

const promptForm = document.getElementById('promptForm');
const promptList = document.getElementById('promptList');
const subscriptionBtn = document.getElementById('subscriptionBtn');
const planBadge = document.getElementById('planBadge');
const checkoutModal = document.getElementById('checkoutModal');
const closeModal = document.getElementById('closeModal');
const confirmUpgrade = document.getElementById('confirmUpgrade');

function saveState() {
  localStorage.setItem('pv-prompts', JSON.stringify(state.prompts));
  localStorage.setItem('pv-subscriber', JSON.stringify(state.isSubscriber));
}

function previewText(content) {
  if (state.isSubscriber) {
    return content;
  }

  const snippet = content.slice(0, 80).trim();
  return `${snippet}... (upgrade to unlock full prompt)`;
}

function renderPrompts() {
  promptList.innerHTML = '';

  state.prompts.forEach((prompt) => {
    const li = document.createElement('li');
    li.className = 'prompt-item';

    const title = document.createElement('strong');
    title.textContent = prompt.title;

    const preview = document.createElement('p');
    preview.className = `prompt-preview ${state.isSubscriber ? '' : 'locked'}`.trim();
    preview.textContent = previewText(prompt.content);

    li.append(title, preview);
    promptList.appendChild(li);
  });

  planBadge.textContent = state.isSubscriber ? 'Pro plan' : 'Free plan';
  planBadge.className = `plan ${state.isSubscriber ? 'pro' : 'free'}`;
  subscriptionBtn.textContent = state.isSubscriber ? 'Manage subscription' : 'Upgrade to Pro';
}

promptForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();

  if (!title || !content) {
    return;
  }

  state.prompts.unshift({ title, content });
  saveState();
  renderPrompts();
  promptForm.reset();
});

subscriptionBtn.addEventListener('click', () => {
  checkoutModal.showModal();
});

closeModal.addEventListener('click', () => {
  checkoutModal.close();
});

confirmUpgrade.addEventListener('click', () => {
  state.isSubscriber = true;
  saveState();
  renderPrompts();
  checkoutModal.close();
});

promptList.addEventListener('copy', (event) => {
  if (!state.isSubscriber) {
    event.preventDefault();
  }
});

renderPrompts();
