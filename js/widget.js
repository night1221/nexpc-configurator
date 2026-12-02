'use strict';

// Калькулятор оптового замовлення NexPC (ЛР №11).
// Код ізольовано в IIFE: жодних глобальних змінних, другий екземпляр чи інші скрипти сторінки не конфліктують.
(function () {
  const BUILD_PRICES = { start: 28300, gamer: 56500, pro: 92800 };
  const WINDOWS_PRICE = 4200;   // грн за ПК
  const DELIVERY_PRICE = 600;   // грн за ПК
  const WARRANTY_RATE = 0.07;   // 7% від ціни збірки
  const MIN_PCS = 1;
  const MAX_PCS = 50;

  const el = {
    count: document.getElementById('pc-count'),
    build: document.getElementById('build-type'),
    win: document.getElementById('win-opt'),
    warranty: document.getElementById('warranty-opt'),
    delivery: document.getElementById('delivery-opt'),
    total: document.getElementById('total-price'),
    perPc: document.getElementById('per-pc'),
    discount: document.getElementById('discount-info'),
    error: document.getElementById('error-pc-count'),
  };

  // Fail-Safe: якщо розмітки віджета немає, тихо виходимо, не ламаючи решту сторінки
  const required = ['count', 'build', 'win', 'warranty', 'delivery', 'total', 'error'];
  if (required.some((key) => !el[key])) {
    console.warn('NexPC widget: розмітку калькулятора не знайдено, віджет вимкнено');
    return;
  }

  const money = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });
  const formatUAH = (value) => `${money.format(value)} ₴`;

  // Перевірка кількості: повертає { value } або { error } з текстом для користувача
  function readCount() {
    const raw = el.count.value.trim();
    if (raw === '') return { error: 'Вкажіть кількість ПК від 1 до 50' };
    if (!/^\d+$/.test(raw)) {
      if (/^\d+[.,]\d+$/.test(raw)) return { error: 'Кількість ПК має бути цілим числом' };
      return { error: 'Введіть кількість ПК від 1 до 50' };
    }
    const value = parseInt(raw, 10);
    if (Number.isNaN(value) || value < MIN_PCS || value > MAX_PCS) {
      return { error: 'Введіть кількість ПК від 1 до 50' };
    }
    return { value };
  }

  function discountRate(count) {
    if (count >= 10) return 0.10;
    if (count >= 5) return 0.05;
    return 0;
  }

  function showError(message) {
    el.error.textContent = message;
    el.error.classList.remove('hidden');
    el.count.setAttribute('aria-invalid', 'true');
    el.count.classList.add('border-red-500', 'ring-2', 'ring-red-500/40');
    el.count.classList.remove('border-white/10');
    el.total.textContent = '—';
    if (el.perPc) el.perPc.textContent = 'Виправте кількість ПК, щоб побачити ціну';
    if (el.discount) el.discount.textContent = '';
  }

  function clearError() {
    el.error.textContent = '';
    el.error.classList.add('hidden');
    el.count.setAttribute('aria-invalid', 'false');
    el.count.classList.remove('border-red-500', 'ring-2', 'ring-red-500/40');
    el.count.classList.add('border-white/10');
  }

  function calculate() {
    const { value: count, error } = readCount();
    if (error) {
      showError(error);
      return;
    }
    clearError();

    // Невідоме значення select (наприклад, змінене через DevTools) замінюємо на базову збірку
    const basePrice = BUILD_PRICES[el.build.value] ?? BUILD_PRICES.start;

    let perPc = basePrice;
    if (el.win.checked) perPc += WINDOWS_PRICE;
    if (el.delivery.checked) perPc += DELIVERY_PRICE;
    if (el.warranty.checked) perPc += Math.round(basePrice * WARRANTY_RATE);

    const subtotal = perPc * count;
    const rate = discountRate(count);
    const total = Math.round(subtotal * (1 - rate));

    if (!Number.isFinite(total) || total < 0) {
      showError('Не вдалося порахувати вартість, перевірте введені дані');
      return;
    }

    el.total.textContent = formatUAH(total);
    if (el.perPc) el.perPc.textContent = `За один ПК: ${formatUAH(perPc)}`;
    if (el.discount) {
      el.discount.textContent = rate > 0
        ? `Знижка ${rate * 100}%: −${formatUAH(subtotal - total)}`
        : 'Знижка діє від 5 ПК';
    }
  }

  el.count.addEventListener('input', calculate);
  // Після виходу з поля приводимо значення до цілого, якщо воно коректне
  el.count.addEventListener('change', () => {
    const { value } = readCount();
    if (value !== undefined) el.count.value = String(value);
  });
  [el.build, el.win, el.warranty, el.delivery].forEach((input) => {
    input.addEventListener('change', calculate);
  });

  calculate();
})();
