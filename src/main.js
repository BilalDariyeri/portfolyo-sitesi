import './style.css'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP Kaydı
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. ASİSTAN VE CHAT MANTIĞI (GEMINI)
// ==========================================
const chatTrigger = document.getElementById('ai-chat-trigger');
const chatBox = document.getElementById('ai-chat-box');
const chatClose = document.getElementById('chat-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

// Sohbet Kutusunu Aç
if (chatTrigger) {
  chatTrigger.addEventListener('click', () => {
    chatBox.classList.remove('chat-hidden');
    chatTrigger.style.display = 'none';
  });
}

// Sohbet Kutusunu Kapat
if (chatClose) {
  chatClose.addEventListener('click', () => {
    chatBox.classList.add('chat-hidden');
    chatTrigger.style.display = 'flex';
  });
}

// Mesajı Ekrana Ekleme (Daktilo Efektiyle)
function addMessage(text, type) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${type}`;
  const p = document.createElement('p');
  msgDiv.appendChild(p);
  chatMessages.appendChild(msgDiv);

  if (type === 'bot') {
    let i = 0;
    const interval = setInterval(() => {
      p.textContent += text[i];
      i++;
      chatMessages.scrollTop = chatMessages.scrollHeight;
      if (i >= text.length) clearInterval(interval);
    }, 15);
  } else {
    p.textContent = text;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  return p;
}

// Backend (Vercel API) Haberleşmesi
async function handleSend() {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  chatInput.value = '';

  const loadingP = addMessage('Düşünüyor...', 'bot');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();
    loadingP.parentElement.remove(); // "Düşünüyor"u kaldır

    if (data.reply) {
      addMessage(data.reply, 'bot');
    } else {
      addMessage("Bir hata oluştu dostum.", 'bot');
    }
  } catch (error) {
    loadingP.parentElement.remove();
    addMessage("Bağlantı hatası! Backend çalışıyor mu?", 'bot');
  }
}

chatSend?.addEventListener('click', handleSend);
chatInput?.addEventListener('keypress', (e) => e.key === 'Enter' && handleSend());

// ==========================================
// 2. BENTO KUTULARI - AKILLI TETİKLEYİCİ
// ==========================================
const bentoItems = document.querySelectorAll('.bento-item');

bentoItems.forEach(item => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    const title = item.querySelector('h3')?.textContent || "bu alan";

    // Chat box kapalıysa aç
    chatBox.classList.remove('chat-hidden');
    chatTrigger.style.display = 'none';

    // Asistana otomatik soru gönder
    const autoPrompt = `Bana Bilal'in ${title} konusundaki uzmanlığından bahseder misin?`;
    chatInput.value = autoPrompt;
    handleSend();
  });
});

// ==========================================
// 3. GSAP & GÖRSEL EFEKTLER
// ==========================================

// Mouse Blob (Mouse Takip Eden Işık)
const blob = document.getElementById("cursor-blob");
document.body.onpointermove = event => {
  const { clientX, clientY } = event;
  blob?.animate({
    left: `${clientX}px`,
    top: `${clientY}px`
  }, { duration: 3000, fill: "forwards" });
};

// Bento Grid Animasyonu
gsap.from('.bento-item', {
  scrollTrigger: {
    trigger: '.bento-grid',
    start: "top 85%"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power4.out"
});

// Başlık Animasyonu
gsap.from('.hero-title', {
  opacity: 0,
  y: 80,
  duration: 1.5,
  ease: "power4.out"
});