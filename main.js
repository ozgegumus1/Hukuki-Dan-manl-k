import './style.css';
import { getLegalAnswer, simulateThinkingDelay } from './legal-ai.js';

/**
 * LexAI - Core Application Logic
 * 2024 - 2026 
 */

// DOM Elementleri
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const chatMessages = document.getElementById('chatMessages');
const questionInput = document.getElementById('questionInput');
const askBtn = document.getElementById('askBtn');
const clearBtn = document.getElementById('clearBtn');

// Header Scroll Efekti
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobil Menü Yönetimi
const toggleMenu = (show) => {
  mobileNav.classList.toggle('open', show);
};

menuToggle.addEventListener('click', () => toggleMenu());

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Scroll Animasyonları (Intersection Observer)
const animateElements = document.querySelectorAll('[data-animate]');
const observerOptions = { 
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

animateElements.forEach(el => observer.observe(el));

// İstatistik Sayacı Animasyonu
const countEl = document.querySelector('[data-count]');
if (countEl) {
  const target = parseInt(countEl.dataset.count);
  const countObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCount(countEl, 0, target, 2000);
      countObserver.disconnect();
    }
  }, { threshold: 0.5 });
  countObserver.observe(countEl);
}

function animateCount(el, start, end, duration) {
  const startTime = performance.now();
  const update = now => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
    const current = Math.round(start + (end - start) * eased);
    
    el.textContent = current >= 1000
      ? (current / 1000).toFixed(0) + '.000+'
      : current;
      
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Chat Fonksiyonları
const handleSendQuestion = async () => {
  const text = questionInput.value.trim();
  if (!text || askBtn.disabled) return;

  appendUserMessage(text);
  questionInput.value = '';
  setLoading(true);

  // Yapay zeka simülasyonu
  const delay = simulateThinkingDelay(text);
  const typingEl = appendTypingIndicator();

  setTimeout(() => {
    typingEl.remove();
    const answer = getLegalAnswer(text);
    appendAIMessage(answer);
    setLoading(false);
  }, delay);
};

// Event Listeners
document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const question = btn.dataset.question;
    questionInput.value = question;
    questionInput.focus();
    document.getElementById('danismanlik').scrollIntoView({ behavior: 'smooth' });
    setTimeout(handleSendQuestion, 400);
  });
});

questionInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSendQuestion();
  }
});

askBtn.addEventListener('click', handleSendQuestion);

clearBtn.addEventListener('click', () => {
  chatMessages.innerHTML = '';
  appendAIMessage(`Sohbet geçmişi temizlendi. Size nasıl yardımcı olabilirim?`);
});

// UI Helper Fonksiyonları
function appendUserMessage(text) {
  const msg = document.createElement('div');
  msg.className = 'msg msg-user animate-in';
  msg.innerHTML = `
    <div class="msg-avatar">Siz</div>
    <div class="msg-body">
      <div class="msg-name">Siz</div>
      <div class="msg-text">${escapeHtml(text)}</div>
    </div>
  `;
  chatMessages.appendChild(msg);
  scrollToBottom();
}

function appendAIMessage(html) {
  const msg = document.createElement('div');
  msg.className = 'msg msg-ai animate-in';
  msg.innerHTML = `
    <div class="msg-avatar">
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
        <path d="M9 1L2 5v8l7 4 7-4V5L9 1z" stroke="#C9A84C" stroke-width="1.2" fill="rgba(201,168,76,0.15)"/>
        <path d="M6 9h6M9 6v6" stroke="#C9A84C" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="msg-body">
      <div class="msg-name">LexAI Danışman</div>
      <div class="msg-text">${html}</div>
    </div>
  `;
  chatMessages.appendChild(msg);
  scrollToBottom();
}

function appendTypingIndicator() {
  const msg = document.createElement('div');
  msg.className = 'msg msg-ai';
  msg.innerHTML = `
    <div class="msg-avatar">
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
        <path d="M9 1L2 5v8l7 4 7-4V5L9 1z" stroke="#C9A84C" stroke-width="1.2" fill="rgba(201,168,76,0.15)"/>
        <path d="M6 9h6M9 6v6" stroke="#C9A84C" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="msg-body">
      <div class="msg-name">LexAI Danışman</div>
      <div class="msg-text" style="padding:0; background:transparent; border:none;">
        <div class="typing-indicator"><span></span><span></span><span></span></div>
      </div>
    </div>
  `;
  chatMessages.appendChild(msg);
  scrollToBottom();
  return msg;
}

function setLoading(isLoading) {
  askBtn.disabled = isLoading;
  askBtn.classList.toggle('loading', isLoading);
}

function scrollToBottom() {
  chatMessages.scrollTo({
    top: chatMessages.scrollHeight,
    behavior: 'smooth'
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML.replace(/\n/g, '<br/>');
}
