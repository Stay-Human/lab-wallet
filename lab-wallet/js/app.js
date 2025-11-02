// js/app.js

class LabWallet {
  constructor() {
    this.currentTab = 'assets';
    this.currentNetwork = 'ethereum';
    this.swapFromToken = 'ETH';
    this.swapToToken = 'USDC';
    this.initElements();
    this.initEventListeners();
    this.renderInitialData();
  }

  initElements() {
    // Navigation
    this.tabLinks = document.querySelectorAll('.nav__item');
    this.tabContents = document.querySelectorAll('.tab-content');
    
    // Header
    this.networkBtn = document.getElementById('networkBtn');
    this.networkDropdown = document.getElementById('networkDropdown');
    this.copyAddressBtn = document.getElementById('copyAddressBtn');
    this.notificationBtn = document.getElementById('notificationBtn');
    
    // Quick actions
    this.quickActionBtns = document.querySelectorAll('.quick-action-btn');
    this.bridgeBtn = document.getElementById('bridgeBtn');
    
    // Tokens
    this.addTokenBtn = document.getElementById('addTokenBtn');
    
    // Swap
    this.swapFromAmountInput = document.getElementById('swapFromAmount');
    this.swapToAmountInput = document.getElementById('swapToAmount');
    this.reverseBtn = document.getElementById('reverseBtn');
    this.executeSwapBtn = document.getElementById('executeSwapBtn');
    this.fromTokenBtn = document.getElementById('fromTokenBtn');
    this.toTokenBtn = document.getElementById('toTokenBtn');
    
    // Send
    this.sendForm = document.getElementById('sendForm');
    this.sendTokenSelect = document.getElementById('sendToken');
    this.maxBtn = document.getElementById('maxBtn');
    
    // Receive
    this.copyFullAddressBtn = document.getElementById('copyFullAddressBtn');
    
    // History
    this.filterBtns = document.querySelectorAll('.filter-btn');
    
    // Modals
    this.settingsBtn = document.getElementById('settingsBtn');
    this.exportKeyBtn = document.getElementById('exportKeyBtn');
    this.addTokenForm = document.getElementById('addTokenForm');
  }

  initEventListeners() {
    // Navigation
    this.tabLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = link.getAttribute('data-tab');
        this.switchTab(tab);
      });
    });

    // Quick actions
    this.quickActionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        if (action) {
          this.switchTab(action);
        }
      });
    });

    // Bridge button
    this.bridgeBtn?.addEventListener('click', () => {
      this.showAlert('🌉 Мост', 'Функция Мост позволяет переносить активы между разными блокчейнами.\n\nВ учебной версии эта функция недоступна.');
    });

    // Network selector
    this.networkBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.networkDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      this.networkDropdown.classList.remove('active');
    });

    // Copy address
    this.copyAddressBtn?.addEventListener('click', () => {
      this.copyToClipboard(walletData.address);
    });

    this.copyFullAddressBtn?.addEventListener('click', () => {
      this.copyToClipboard(walletData.address);
    });

    // Notifications
    this.notificationBtn?.addEventListener('click', () => {
      this.openModal('notificationsModal');
    });

    // Add token
    this.addTokenBtn?.addEventListener('click', () => {
      this.openModal('addTokenModal');
    });

    // Swap
    this.swapFromAmountInput?.addEventListener('input', () => {
      this.calculateSwap();
    });

    this.reverseBtn?.addEventListener('click', () => {
      this.reverseSwap();
    });

    this.executeSwapBtn?.addEventListener('click', () => {
      this.executeSwap();
    });

    // Send
    this.sendForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.executeSend();
    });

    this.sendTokenSelect?.addEventListener('change', () => {
      this.updateSendBalance();
    });

    this.maxBtn?.addEventListener('click', () => {
      this.setMaxAmount();
    });

    // History filters
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterHistory(btn.getAttribute('data-filter'));
        
        // Update active state
        this.filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
      });
    });

    // Settings
    this.settingsBtn?.addEventListener('click', () => {
      this.openModal('settingsModal');
    });

    this.exportKeyBtn?.addEventListener('click', () => {
      this.exportPrivateKey();
    });

    // Add token form
    this.addTokenForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.addCustomToken();
    });

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        this.closeModal(modalId);
      });
    });

    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', () => {
        const modal = overlay.closest('.modal');
        if (modal) {
          this.closeModal(modal.id);
        }
      });
    });
  }

  renderInitialData() {
    this.renderNetworkDropdown();
    this.renderTokens();
    this.renderHistory();
    this.renderNFTs();
    this.updateSendBalance();
  }

  // Tab switching
  switchTab(tabName) {
    this.currentTab = tabName;
    
    // Update nav
    this.tabLinks.forEach(link => {
      if (link.getAttribute('data-tab') === tabName) {
        link.classList.add('nav__item--active');
      } else {
        link.classList.remove('nav__item--active');
      }
    });

    // Update content
    this.tabContents.forEach(content => {
      content.style.display = 'none';
    });
    
    const activeTab = document.getElementById(`tab-${tabName}`);
    if (activeTab) {
      activeTab.style.display = 'block';
    }
  }

  // Network
  renderNetworkDropdown() {
    const html = networks.map(net => `
      <div class="network-option" data-network="${net.id}">
        <span style="font-size: 18px;">${net.icon}</span>
        <span>${net.name}</span>
      </div>
    `).join('');
    this.networkDropdown.innerHTML = html;

    // Add click handlers
    document.querySelectorAll('.network-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const netId = opt.getAttribute('data-network');
        this.switchNetwork(netId);
      });
    });
  }

  switchNetwork(networkId) {
    const network = networks.find(n => n.id === networkId);
    if (!network) return;

    this.currentNetwork = networkId;
    document.getElementById('currentNetworkIcon').textContent = network.icon;
    document.getElementById('currentNetworkName').textContent = network.name;
    document.getElementById('receiveNetwork').textContent = network.name;
    this.networkDropdown.classList.remove('active');
    
    this.showNotification(`Сеть переключена на ${network.name}`);
  }

  // Tokens
  renderTokens() {
    const html = tokens.map(token => {
      const valueUSD = token.balance * token.priceUSD;
      const changeClass = token.change24h >= 0 ? 'positive' : 'negative';
      const changeSign = token.change24h >= 0 ? '+' : '';
      
      return `
        <div class="token-item" data-token="${token.symbol}">
          <div class="token-item__left">
            <div class="token-icon" style="background-color: ${token.color}">
              ${token.icon}
            </div>
            <div class="token-info">
              <h4>${token.symbol}</h4>
              <p>${token.name}</p>
            </div>
          </div>
          <div class="token-item__right">
            <div class="token-balance">${token.balance.toFixed(4)} ${token.symbol}</div>
            <div class="token-value">$${valueUSD.toFixed(2)}</div>
            <div class="token-change token-change--${changeClass}">
              ${changeSign}${token.change24h.toFixed(2)}%
            </div>
          </div>
        </div>
      `;
    }).join('');
    
    document.getElementById('tokensList').innerHTML = html;

    // Add click handlers for token details
    document.querySelectorAll('.token-item').forEach(item => {
      item.addEventListener('click', () => {
        const tokenSymbol = item.getAttribute('data-token');
        this.showTokenDetails(tokenSymbol);
      });
    });
  }

  showTokenDetails(symbol) {
    const token = tokens.find(t => t.symbol === symbol);
    if (!token) return;

    const valueUSD = token.balance * token.priceUSD;
    const changeClass = token.change24h >= 0 ? 'positive' : 'negative';
    const changeSign = token.change24h >= 0 ? '+' : '';

    const html = `
      <div style="text-align: center; margin-bottom: 24px;">
        <div class="token-icon" style="background-color: ${token.color}; width: 60px; height: 60px; font-size: 30px; margin: 0 auto 16px;">
          ${token.icon}
        </div>
        <h3 style="font-size: 24px; margin-bottom: 4px;">${token.symbol}</h3>
        <p style="color: var(--color-text-secondary);">${token.name}</p>
      </div>

      <div style="background: var(--color-bg); padding: 20px; border-radius: var(--radius-md); margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
          <span style="color: var(--color-text-secondary);">Баланс</span>
          <strong>${token.balance.toFixed(8)} ${token.symbol}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
          <span style="color: var(--color-text-secondary);">Стоимость</span>
          <strong>$${valueUSD.toFixed(2)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
          <span style="color: var(--color-text-secondary);">Цена</span>
          <strong>$${token.priceUSD.toFixed(2)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: var(--color-text-secondary);">Изменение 24ч</span>
          <strong class="token-change--${changeClass}" style="color: var(--color-${changeClass === 'positive' ? 'success' : 'error'});">
            ${changeSign}${token.change24h.toFixed(2)}%
          </strong>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <button class="btn btn--primary" onclick="wallet.switchTab('send'); wallet.closeModal('tokenDetailsModal');">
          📤 Отправить
        </button>
        <button class="btn btn--secondary" onclick="wallet.switchTab('swap'); wallet.closeModal('tokenDetailsModal');">
          🔄 Обменять
        </button>
      </div>
    `;

    document.getElementById('tokenDetailsBody').innerHTML = html;
    this.openModal('tokenDetailsModal');
  }

  addCustomToken() {
    const contract = document.getElementById('tokenContract').value;
    const symbol = document.getElementById('tokenSymbol').value;
    const decimals = document.getElementById('tokenDecimals').value;

    // Простая валидация
    if (!contract.startsWith('0x') || contract.length !== 42) {
      this.showAlert('Ошибка', 'Некорректный адрес контракта');
      return;
    }

    this.showAlert('✅ Токен добавлен', `${symbol} успешно добавлен в ваш кошелек.\n\nВ реальном приложении токен будет отображаться после подтверждения в блокчейне.`);
    this.closeModal('addTokenModal');
    this.addTokenForm.reset();
  }

  // Swap
  calculateSwap() {
    const amount = parseFloat(this.swapFromAmountInput.value) || 0;
    
    if (amount <= 0) {
      this.swapToAmountInput.value = '';
      return;
    }

    const fromToken = tokens.find(t => t.symbol === this.swapFromToken);
    const toToken = tokens.find(t => t.symbol === this.swapToToken);

    if (!fromToken || !toToken) return;

    // Конвертация через USD
    const amountInUSD = amount * fromToken.priceUSD;
    const convertedAmount = amountInUSD / toToken.priceUSD;

    // Учитываем проскальзывание 0.5%
    const slippage = 0.005;
    const finalAmount = convertedAmount * (1 - slippage);

    this.swapToAmountInput.value = finalAmount.toFixed(8);

    // Обновляем курс
    const rate = (fromToken.priceUSD / toToken.priceUSD).toFixed(4);
    document.getElementById('swapRate').textContent = `1 ${this.swapFromToken} = ${rate} ${this.swapToToken}`;

    // Обновляем балансы
    document.getElementById('fromBalance').textContent = fromToken.balance.toFixed(4);
    document.getElementById('fromSymbol').textContent = fromToken.symbol;
    document.getElementById('toBalance').textContent = toToken.balance.toFixed(4);
    document.getElementById('toSymbol').textContent = toToken.symbol;
  }

  reverseSwap() {
    // Меняем местами токены
    [this.swapFromToken, this.swapToToken] = [this.swapToToken, this.swapFromToken];

    const fromToken = tokens.find(t => t.symbol === this.swapFromToken);
    const toToken = tokens.find(t => t.symbol === this.swapToToken);

    // Обновляем UI
    const fromBtn = document.getElementById('fromTokenBtn');
    const toBtn = document.getElementById('toTokenBtn');

    fromBtn.querySelector('.token-icon').textContent = fromToken.icon;
    fromBtn.querySelector('.token-symbol').textContent = fromToken.symbol;
    
    toBtn.querySelector('.token-icon').textContent = toToken.icon;
    toBtn.querySelector('.token-symbol').textContent = toToken.symbol;

    // Пересчитываем
    const currentAmount = this.swapFromAmountInput.value;
    this.swapFromAmountInput.value = this.swapToAmountInput.value;
    this.calculateSwap();
  }

  executeSwap() {
    const amount = parseFloat(this.swapFromAmountInput.value);
    
    if (!amount || amount <= 0) {
      this.showAlert('Ошибка', 'Введите сумму для обмена');
      return;
    }

    const fromToken = tokens.find(t => t.symbol === this.swapFromToken);
    
    if (amount > fromToken.balance) {
      this.showAlert('Ошибка', `Недостаточно ${this.swapFromToken}. Доступно: ${fromToken.balance.toFixed(4)}`);
      return;
    }

    const toAmount = this.swapToAmountInput.value;

    this.showAlert(
      '✅ Обмен выполнен', 
      `Обмен выполнен успешно!\n\n` +
      `Отдано: ${amount} ${this.swapFromToken}\n` +
      `Получено: ${toAmount} ${this.swapToToken}\n\n` +
      `ID транзакции: 0x${Math.random().toString(36).substr(2, 16)}\n\n` +
      `В реальном приложении транзакция будет обработана смарт-контрактом.`
    );

    // Очищаем поля
    this.swapFromAmountInput.value = '';
    this.swapToAmountInput.value = '';
  }

  // Send
  updateSendBalance() {
    const selectedSymbol = this.sendTokenSelect.value;
    const token = tokens.find(t => t.symbol === selectedSymbol);
    
    if (token) {
      document.getElementById('sendAvailable').textContent = `Доступно: ${token.balance.toFixed(8)} ${token.symbol}`;
    }
  }

  setMaxAmount() {
    const selectedSymbol = this.sendTokenSelect.value;
    const token = tokens.find(t => t.symbol === selectedSymbol);
    
    if (token) {
      // Оставляем немного на комиссию
      const maxAmount = token.symbol === 'ETH' ? token.balance - 0.001 : token.balance;
      document.getElementById('sendAmount').value = Math.max(0, maxAmount).toFixed(8);
    }
  }

  executeSend() {
    const token = this.sendTokenSelect.value;
    const recipient = document.getElementById('recipientAddress').value;
    const amount = parseFloat(document.getElementById('sendAmount').value);
    const gasSpeed = document.querySelector('input[name="gas"]:checked').value;

    // Валидация
    if (!recipient || recipient.length < 10) {
      this.showAlert('Ошибка', 'Введите корректный адрес получателя');
      return;
    }

    if (!amount || amount <= 0) {
      this.showAlert('Ошибка', 'Введите сумму для отправки');
      return;
    }

    const selectedToken = tokens.find(t => t.symbol === token);
    if (amount > selectedToken.balance) {
      this.showAlert('Ошибка', `Недостаточно средств. Доступно: ${selectedToken.balance.toFixed(8)} ${token}`);
      return;
    }

    const gasTime = {
      slow: '~5 минут',
      normal: '~2 минуты',
      fast: '~30 секунд'
    }[gasSpeed];

    this.showAlert(
      '✅ Транзакция отправлена',
      `Отправка выполнена успешно!\n\n` +
      `Токен: ${token}\n` +
      `Сумма: ${amount}\n` +
      `Получатель: ${recipient.slice(0, 10)}...${recipient.slice(-8)}\n` +
      `Скорость: ${gasSpeed} (${gasTime})\n` +
      `Комиссия: ~$4.50\n\n` +
      `ID: 0x${Math.random().toString(36).substr(2, 16)}\n\n` +
      `В реальном приложении транзакция будет обработана блокчейном.`
    );

    // Очищаем форму
    this.sendForm.reset();
    this.updateSendBalance();
  }

  // History
  renderHistory(filter = 'all') {
    const iconMap = {
      swap: { emoji: '🔄', class: 'swap' },
      send: { emoji: '📤', class: 'send' },
      receive: { emoji: '📥', class: 'receive' },
      approve: { emoji: '✅', class: 'approve' }
    };

    let filteredTx = transactions;
    
    if (filter !== 'all') {
      const filterMap = {
        'sent': 'send',
        'received': 'receive',
        'swap': 'swap'
      };
      filteredTx = transactions.filter(tx => tx.type === filterMap[filter]);
    }

    const html = filteredTx.map(tx => {
      const icon = iconMap[tx.type];
      let title = '';
      let subtitle = '';
      
      if (tx.type === 'swap') {
        title = `Обмен ${tx.fromToken} → ${tx.toToken}`;
        subtitle = `${tx.fromAmount} ${tx.fromToken} → ${tx.toAmount} ${tx.toToken}`;
      } else if (tx.type === 'send') {
        title = `Отправлено ${tx.token}`;
        subtitle = `Кому: ${tx.to}`;
      } else if (tx.type === 'receive') {
        title = `Получено ${tx.token}`;
        subtitle = `От: ${tx.from}`;
      } else if (tx.type === 'approve') {
        title = `Approve ${tx.token}`;
        subtitle = tx.spender;
      }
      
      return `
        <div class="transaction-item">
          <div class="transaction-item__left">
            <div class="transaction-icon transaction-icon--${icon.class}">
              ${icon.emoji}
            </div>
            <div class="transaction-info">
              <h4>${title}</h4>
              <p>${tx.id} • ${tx.timestamp}</p>
            </div>
          </div>
          <div class="transaction-item__right">
            <div class="transaction-amount">${subtitle}</div>
            <span class="transaction-status transaction-status--${tx.status}">
              ${tx.status === 'success' ? 'Успешно' : 'В обработке'}
            </span>
          </div>
        </div>
      `;
    }).join('');
    
    document.getElementById('historyList').innerHTML = html || '<p style="text-align: center; padding: 40px; color: var(--color-text-secondary);">Транзакций не найдено</p>';
  }

  filterHistory(filter) {
    this.renderHistory(filter);
  }

  // NFT
  renderNFTs() {
    const html = nfts.map(nft => `
      <div class="nft-card" data-nft="${nft.id}">
        <div class="nft-image">${nft.image}</div>
        <div class="nft-info">
          <div class="nft-name">${nft.name}</div>
          <div class="nft-collection">${nft.collection}</div>
          <div class="nft-network">${nft.network}</div>
        </div>
      </div>
    `).join('');
    
    document.getElementById('nftGrid').innerHTML = html;

    // Add click handlers
    document.querySelectorAll('.nft-card').forEach(card => {
      card.addEventListener('click', () => {
        const nftId = parseInt(card.getAttribute('data-nft'));
        this.showNFTDetails(nftId);
      });
    });
  }

  showNFTDetails(nftId) {
    const nft = nfts.find(n => n.id === nftId);
    if (!nft) return;

    this.showAlert(
      `${nft.image} ${nft.name}`,
      `Коллекция: ${nft.collection}\n` +
      `Сеть: ${nft.network}\n\n` +
      `В полной версии здесь будут детали NFT:\n` +
      `• Описание\n` +
      `• Атрибуты\n` +
      `• История продаж\n` +
      `• Ссылка на OpenSea`
    );
  }

  // Settings
  exportPrivateKey() {
    const confirmed = confirm(
      '⚠️ ПРЕДУПРЕЖДЕНИЕ!\n\n' +
      'Приватный ключ дает полный доступ к вашему кошельку.\n\n' +
      'Никогда не делитесь им с другими людьми!\n\n' +
      'Это учебная версия. Продолжить?'
    );

    if (confirmed) {
      const fakeKey = 'word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12';
      this.showAlert(
        '🔑 Seed-фраза',
        `${fakeKey}\n\n` +
        `⚠️ ВНИМАНИЕ: Это демо-данные!\n\n` +
        `В реальном приложении здесь будет ваша настоящая seed-фраза.\n\n` +
        `Храните её в безопасном месте!`
      );
    }
  }

  // Utilities
  copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      this.showNotification('✅ Адрес скопирован');
    }).catch(() => {
      this.showAlert('Ошибка', 'Не удалось скопировать адрес');
    });
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  showAlert(title, message) {
    alert(`${title}\n\n${message}`);
  }

  showNotification(message) {
    // Простое уведомление через alert
    // В production версии здесь будет toast-уведомление
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 90px;
      right: 20px;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 16px 20px;
      box-shadow: var(--shadow-lg);
      z-index: 3000;
      animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }
}

// Глобальная переменная для доступа из HTML onclick
let wallet;

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  wallet = new LabWallet();
  
  // Добавляем CSS для анимаций уведомлений
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});
