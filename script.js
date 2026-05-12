const tg = window.Telegram.WebApp;
tg.expand();

// Элементы
const aiInput = document.getElementById('aiInput');
const charCount = document.getElementById('charCount');
const tokenBalance = document.getElementById('tokenBalance');
const cabTokens = document.getElementById('cabTokens');
const tgId = document.getElementById('tgId');

// Инициализация юзера
if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
    tgId.innerText = tg.initDataUnsafe.user.id;
}

// Счетчик символов
aiInput.addEventListener('input', () => {
    charCount.innerText = aiInput.value.length;
});

// Кабинет
function openCabinet() { document.getElementById('cabinetModal').style.display = 'flex'; }
function closeCabinet() { document.getElementById('cabinetModal').style.display = 'none'; }

// Жидкое стекло
function openStarsAlert() {
    closeCabinet();
    document.getElementById('starsOverlay').style.display = 'flex';
    tg.HapticFeedback.notificationOccurred('warning');
}
function closeStarsAlert() { document.getElementById('starsOverlay').style.display = 'none'; }

// Покупка
function payWithStars() {
    tg.HapticFeedback.impactOccurred('heavy');
    tg.showConfirm("Купить 50 токенов за 150 звёзд?", (ok) => {
        if (ok) {
            updateBalance(parseInt(tokenBalance.innerText) + 50);
            closeStarsAlert();
            tg.showAlert("Успешно! 50 токенов зачислено на ваш баланс.");
        }
    });
}

function updateBalance(num) {
    tokenBalance.innerText = num;
    cabTokens.innerText = num;
}

// Обработка
async function process(mode) {
    const text = aiInput.value.trim();
    const current = parseInt(tokenBalance.innerText);

    if (!text) return tg.showAlert("Сначала введите текст.");
    if (current <= 0) return openStarsAlert();

    const btn = mode === 'humanize' ? document.querySelector('.btn-primary') : document.querySelector('.btn-outline');
    const oldText = btn.innerText;
    
    btn.innerText = "Работаем...";
    btn.disabled = true;

    // Имитация задержки сети
    setTimeout(() => {
        document.getElementById('outputContainer').style.display = 'block';
        document.getElementById('resultText').innerText = mode === 'humanize' 
            ? "Это очеловеченный текст в стиле Li-mit Studio. Мы изменили структуру предложений и убрали характерные для ИИ шаблоны."
            : "Анализ Li-mit Detector: Вероятность использования ИИ — 92%.";
        
        updateBalance(current - 1);
        btn.innerText = oldText;
        btn.disabled = false;
        tg.HapticFeedback.notificationOccurred('success');
    }, 1500);
}

// Закрытие модалок при клике мимо
window.onclick = (e) => {
    if (e.target.className === 'modal' || e.target.className === 'stars-overlay') {
        closeCabinet();
        closeStarsAlert();
    }
}
