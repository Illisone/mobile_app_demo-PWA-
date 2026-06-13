// ========== SVG АВАТАРКИ (генерируем на лету) ==========
function getAvatarSVG(text, color1, color2) {
    const colors = [
        ['#007aff','#5856d6'],
        ['#ff3b30','#ff9500'],
        ['#34c759','#30d158'],
        ['#ff9500','#ffcc00'],
        ['#af52de','#bf5af2'],
        ['#5856d6','#a2845e'],
        ['#ff2d55','#ff6482'],
        ['#5ac8fa','#64d2ff']
    ];
    const c = colors[Math.abs(text.charCodeAt(0)) % colors.length];
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c[0]}"/><stop offset="100%" stop-color="${c[1]}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)" rx="100"/><text x="100" y="125" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="90" font-weight="700" fill="white" text-anchor="middle">${text}</text></svg>`)}`;
}

function getProductSVG(name, color) {
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="${color}" rx="24"/><text x="200" y="180" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="32" font-weight="600" fill="white" text-anchor="middle" opacity="0.9">${name}</text><text x="200" y="230" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="18" fill="white" text-anchor="middle" opacity="0.6">DemoApp</text><circle cx="200" cy="280" r="40" fill="white" opacity="0.15"/><text x="200" y="295" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="36" fill="white" text-anchor="middle">📦</text></svg>`)}`;
}

function getPostSVG(emoji, color) {
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="${color}"/><text x="300" y="220" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="120" text-anchor="middle">${emoji}</text><text x="300" y="320" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="20" fill="white" text-anchor="middle" opacity="0.7">DemoApp</text></svg>`)}`;
}

// ========== ПОЛЬЗОВАТЕЛЬ ==========
let currentUser = { id: 1001, name: "Алексей", avatar: "А", avatarUrl: getAvatarSVG("А", '#007aff', '#5856d6') };

// ========== ПОСТЫ ==========
let posts = [
    {
        id: 1,
        community: "DemoApp",
        avatar: "DA",
        avatarUrl: getAvatarSVG("DA", '#007aff', '#5856d6'),
        time: "2 часа назад",
        text: "🎉 Открытие нового филиала! Ждем вас по адресу: ул. Примерная, 15. Первым 50 посетителям скидка 30%!",
        image: getPostSVG("🎉", "#007aff"),
        likes: 45,
        liked: false,
        comments: [
            { id: 1, user: "Дмитрий", avatarUrl: getAvatarSVG("Д", '#ff3b30', '#ff9500'), text: "Поздравляю!", time: "1 час назад", replies: [], reaction: null },
            { id: 2, user: "Анна", avatarUrl: getAvatarSVG("А", '#34c759', '#30d158'), text: "Обязательно зайду", time: "30 мин назад", replies: [], reaction: null }
        ]
    },
    {
        id: 2,
        community: "DemoApp",
        avatar: "DA",
        avatarUrl: getAvatarSVG("DA", '#007aff', '#5856d6'),
        time: "вчера",
        text: "🔥 Супер-акция! Весь каталог со скидкой до 50%. Успейте купить по выгодной цене!",
        image: getPostSVG("🔥", "#ff3b30"),
        likes: 28,
        liked: false,
        comments: [
            { id: 3, user: "Максим", avatarUrl: getAvatarSVG("М", '#af52de', '#bf5af2'), text: "Отличные цены!", time: "вчера", replies: [], reaction: null }
        ]
    },
    {
        id: 3,
        community: "DemoApp",
        avatar: "DA",
        avatarUrl: getAvatarSVG("DA", '#007aff', '#5856d6'),
        time: "3 дня назад",
        text: "⭐ Нам 2 года! Спасибо всем клиентам за доверие. Устраиваем розыгрыш призов!",
        image: getPostSVG("⭐", "#ff9500"),
        likes: 67,
        liked: false,
        comments: [
            { id: 4, user: "Елена", avatarUrl: getAvatarSVG("Е", '#ff2d55', '#ff6482'), text: "С днем рождения!", time: "2 дня назад", replies: [], reaction: null }
        ]
    }
];

let nextCommentId = 5;

// ========== ТОВАРЫ ==========
const products = [
    { id: 1, name: "MacBook Pro", price: "199 990 ₽", oldPrice: "249 990 ₽", spec: "16GB/512GB", desc: "Мощнейший ноутбук для работы и творчества. Батарея до 22 часов.", image: getProductSVG("MacBook", "#1c1c1e"), sale: true },
    { id: 2, name: "iPhone 16 Pro", price: "129 990 ₽", oldPrice: "149 990 ₽", spec: "256GB", desc: "Флагманский смартфон с лучшей камерой. Титан, A18 чип.", image: getProductSVG("iPhone", "#3a3a3c"), sale: true },
    { id: 3, name: "AirPods Pro", price: "29 990 ₽", oldPrice: null, spec: "Active Noise Cancelling", desc: "Лучшие наушники с шумоподавлением. Батарея 30 часов.", image: getProductSVG("AirPods", "#f2f2f7"), sale: false },
    { id: 4, name: "iPad Air", price: "79 990 ₽", oldPrice: "89 990 ₽", spec: "11 дюймов", desc: "Планшет для творчества и работы. Поддержка Apple Pencil.", image: getProductSVG("iPad", "#5856d6"), sale: true }
];

// ========== ОБЩИЙ ЧАТ ==========
let chatMessages = [
    { id: 1, name: "Алексей", avatar: "А", avatarUrl: getAvatarSVG("А", '#007aff', '#5856d6'), text: "Всем привет! Как у вас дела?", time: "10:30", isAdmin: false, reactions: [], replyTo: null },
    { id: 2, name: "Мария", avatar: "М", avatarUrl: getAvatarSVG("М", '#af52de', '#bf5af2'), text: "Привет! Отлично, осваиваю приложение)", time: "10:32", isAdmin: false, reactions: [], replyTo: null },
    { id: 3, name: "Дмитрий", avatar: "Д", avatarUrl: getAvatarSVG("Д", '#ff3b30', '#ff9500'), text: "Тоже здесь, всё нравится", time: "10:35", isAdmin: false, reactions: [], replyTo: null },
    { id: 4, name: "Администратор", avatar: "A", avatarUrl: getAvatarSVG("A", '#007aff', '#5856d6'), text: "Рады всех видеть! Задавайте вопросы", time: "10:40", isAdmin: true, reactions: [], replyTo: null }
];

let nextChatId = 5;

// ========== ЛИЧНЫЕ ЧАТЫ И КОНТАКТЫ ==========
let privateChats = {};

const contacts = [
    { id: 2001, name: "Мария", avatar: "М", avatarUrl: getAvatarSVG("М", '#af52de', '#bf5af2'), status: "онлайн" },
    { id: 2002, name: "Дмитрий", avatar: "Д", avatarUrl: getAvatarSVG("Д", '#ff3b30', '#ff9500'), status: "онлайн" },
    { id: 2003, name: "Анна", avatar: "А", avatarUrl: getAvatarSVG("А", '#34c759', '#30d158'), status: "была 5 мин назад" },
    { id: 2004, name: "Елена", avatar: "Е", avatarUrl: getAvatarSVG("Е", '#ff2d55', '#ff6482'), status: "онлайн" },
    { id: 2005, name: "Сергей", avatar: "С", avatarUrl: getAvatarSVG("С", '#5ac8fa', '#64d2ff'), status: "был час назад" }
];

// ========== НАСТРОЙКИ ==========
let isDark = false;
let pushEnabled = true;
let chatNotificationsEnabled = true;
let replyTargetMsg = null;
let activeTab = 'feed';
let currentPrivateUserId = null;

// ========== УТИЛИТЫ ==========
function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1500);
}

function vibrate() {
    if (window.navigator && window.navigator.vibrate) navigator.vibrate(30);
}

function showNotification(title, body) {
    if (pushEnabled && Notification.permission === 'granted') new Notification(title, { body: body });
}

// ========== РЕНДЕР ЛЕНТЫ ==========
function renderFeed() {
    let html = '<h2 style="font-size:20px; margin-bottom:16px;"><i class="fas fa-newspaper" style="color:#007aff;"></i> Новости</h2>';

    for (let post of posts) {
        const likeIcon = post.liked ? 'fas' : 'far';
        html += `
            <div class="post-card">
                <div class="post-header">
                    <img class="post-avatar-img" src="${post.avatarUrl}" alt="">
                    <div>
                        <div class="post-community">${post.community}</div>
                        <div class="post-time">${post.time}</div>
                    </div>
                </div>
                <img class="post-image" src="${post.image}" alt="">
                <div class="post-text">${post.text}</div>
                <div class="post-stats">
                    <span class="like-post" data-id="${post.id}"><i class="${likeIcon} fa-heart"></i> <span id="likes-${post.id}">${post.likes}</span></span>
                    <span class="toggle-comments" data-id="${post.id}"><i class="far fa-comment"></i> <span id="comments-count-${post.id}">${post.comments.length}</span></span>
                </div>
                <div class="comments-section" id="comments-${post.id}">
        `;

        for (let i = 0; i < post.comments.length; i++) {
            const c = post.comments[i];
            html += `
                <div class="comment-item" data-comment-id="${c.id}">
                    <div class="comment-header">
                        <img class="comment-avatar-img" src="${c.avatarUrl || getAvatarSVG(c.user[0], '#007aff', '#5856d6')}" alt="">
                        <div class="comment-meta">
                            <span class="comment-user">${c.user}</span>
                            <span class="comment-time">${c.time}</span>
                        </div>
                    </div>
                    <div class="comment-text">${c.text}</div>
                    ${c.reaction ? `<div class="comment-reaction">${c.reaction}</div>` : ''}
                    <div class="comment-actions">
                        <span class="comment-action-link" data-post="${post.id}" data-comment="${c.id}" data-user="${c.user}"><i class="fas fa-reply"></i> Ответить</span>
                        <span class="comment-action-link comment-react-btn" data-post="${post.id}" data-comment="${c.id}"><i class="far fa-smile"></i></span>
                    </div>
            `;
            if (c.replies && c.replies.length) {
                for (let r of c.replies) {
                    html += `<div class="comment-replies"><div class="comment-header"><span class="comment-user">${r.user}</span><span class="comment-time">${r.time}</span></div><div class="comment-text">${r.text}</div></div>`;
                }
            }
            html += `</div>`;
        }

        html += `
                    <div class="comment-form">
                        <div class="comment-reply-bar" id="comment-reply-bar-${post.id}" style="display:none;">
                            <span><i class="fas fa-reply"></i> <span id="comment-reply-text-${post.id}"></span></span>
                            <i class="fas fa-times" id="comment-cancel-reply-${post.id}"></i>
                        </div>
                        <div class="comment-input-row">
                            <input type="text" class="comment-input" placeholder="Написать комментарий..." id="comment-input-${post.id}">
                            <button class="comment-send" data-id="${post.id}"><i class="fas fa-paper-plane"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    return html;
}

// ========== РЕНДЕР КАТАЛОГА ==========
function renderCatalog() {
    let html = `<div class="section-header"><h2 class="section-title"><i class="fas fa-store" style="color:#007aff;"></i> Каталог</h2><span class="sale-badge"><i class="fas fa-fire"></i> Акции</span></div>`;
    for (let p of products) {
        html += `
            <div class="product-card ${p.sale ? 'sale' : ''}" data-id="${p.id}">
                ${p.sale ? '<div class="sale-tag"><i class="fas fa-tag"></i> Скидка</div>' : ''}
                <div class="product-content">
                    <img class="product-img" src="${p.image}" alt="${p.name}">
                    <div class="product-info">
                        <div class="product-name">${p.name}</div>
                        <div class="product-price">${p.price} ${p.oldPrice ? `<span class="product-price-old">${p.oldPrice}</span>` : ''}</div>
                        <div class="product-spec">${p.spec}</div>
                    </div>
                </div>
            </div>
        `;
    }
    html += `<div class="business-card"><i class="fas fa-truck-fast" style="font-size:24px; color:#007aff;"></i><p><i class="fas fa-check-circle"></i> Бесплатная доставка от 5 000 ₽</p><p><i class="fas fa-shield-alt"></i> Гарантия 2 года</p><p><i class="fas fa-percent"></i> Рассрочка 0%</p></div>`;
    return html;
}

// ========== РЕНДЕР ОБЩЕГО ЧАТА ==========
function renderChat() {
    let html = `
        <div class="chat-container">
            <div class="chat-header-bar">
                <h2 style="font-size:20px; margin:0;"><i class="fas fa-comments" style="color:#007aff;"></i> Общий чат</h2>
                <button class="chat-contacts-btn" id="contactsBtn"><i class="fas fa-user-friends"></i></button>
            </div>
            <p style="font-size:12px; color:#8e8e93; margin:0 0 12px 0;">Нажмите на аватар для личного сообщения</p>
            <div class="chat-messages-area" id="chatMessagesArea">
    `;

    for (let m of chatMessages) {
        let replyHtml = '';
        if (m.replyTo) {
            replyHtml = `<div class="chat-reply-preview"><i class="fas fa-reply"></i> ${m.replyTo.name}: ${m.replyTo.text.substring(0, 40)}</div>`;
        }
        let reactionsHtml = '';
        if (m.reactions && m.reactions.length) {
            const counts = {};
            for (let r of m.reactions) counts[r] = (counts[r] || 0) + 1;
            reactionsHtml = '<div class="chat-reactions">';
            for (let [r, c] of Object.entries(counts)) reactionsHtml += `<span class="chat-reaction" data-msg="${m.id}" data-reaction="${r}">${r} ${c}</span>`;
            reactionsHtml += '</div>';
        }

        html += `
            <div class="chat-message" data-msg-id="${m.id}">
                <img class="chat-avatar-img" src="${m.avatarUrl}" data-name="${m.name}" data-avatar="${m.avatar}" alt="">
                <div class="chat-bubble">
                    <div class="chat-name">${m.name} ${m.isAdmin ? '<i class="fas fa-check-circle" style="color:#007aff;"></i>' : ''}</div>
                    ${replyHtml}
                    <div class="chat-text">${m.text}</div>
                    <div class="chat-time">${m.time}</div>
                    ${reactionsHtml}
                    <div class="chat-actions-bottom">
                        <span class="chat-action-link" data-id="${m.id}" data-name="${m.name}" data-text="${m.text.replace(/"/g, '&quot;')}"><i class="fas fa-reply"></i> Ответить</span>
                        <span class="chat-action-link chat-react-btn" data-id="${m.id}"><i class="far fa-smile"></i></span>
                    </div>
                </div>
            </div>
        `;
    }

    html += `
            </div>
            <div class="chat-input-wrapper">
                <div id="chatReplyPreviewBar" class="chat-reply-preview-bar" style="display:none;">
                    <span><i class="fas fa-reply"></i> <span id="replyPreviewText"></span></span>
                    <i class="fas fa-times" id="cancelReplyBtn"></i>
                </div>
                <div class="chat-fixed-input">
                    <input type="text" class="chat-input" id="chatInput" placeholder="Сообщение...">
                    <button class="chat-send-btn" id="sendChatBtn"><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
        </div>
    `;
    return html;
}

// ========== РЕНДЕР ЛИЧНОГО ЧАТА ==========
function renderPrivateChat(userId) {
    const chat = privateChats[userId];
    if (!chat) return '';

    const contact = contacts.find(c => c.id === userId) || chat.user;

    let html = `
        <div class="private-chat-screen">
            <div class="private-chat-header">
                <button class="private-back-btn" id="privateBackBtn"><i class="fas fa-arrow-left"></i></button>
                <img class="private-chat-avatar-img" src="${contact.avatarUrl}" alt="">
                <div class="private-chat-info">
                    <div class="private-chat-name">${contact.name}</div>
                    <div class="private-chat-status">${contact.status || 'онлайн'}</div>
                </div>
            </div>
            <div class="private-chat-messages" id="privateChatMessages">
    `;

    const msgs = chat.messages;
    if (!msgs.length) {
        html += '<div class="private-chat-empty">Напишите первое сообщение</div>';
    } else {
        for (let m of msgs) {
            html += `<div class="private-message ${m.sender === 'me' ? 'my' : ''}"><div class="private-bubble">${m.text}<div class="private-msg-time">${m.time}</div></div></div>`;
        }
    }

    html += `
            </div>
            <div class="private-chat-input-area">
                <input type="text" class="private-chat-input" id="privateChatInput" placeholder="Сообщение...">
                <button class="private-chat-send" id="privateChatSend"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    return html;
}

// ========== РЕНДЕР СПИСКА КОНТАКТОВ ==========
function renderContacts() {
    let html = `
        <div class="contacts-screen">
            <div class="contacts-header">
                <button class="private-back-btn" id="contactsBackBtn"><i class="fas fa-arrow-left"></i></button>
                <h2 style="font-size:20px; margin:0;"><i class="fas fa-user-friends" style="color:#007aff;"></i> Контакты</h2>
                <div style="width:40px;"></div>
            </div>
            <div class="contacts-list" id="contactsList">
    `;

    for (let contact of contacts) {
        const lastMsg = privateChats[contact.id]?.messages?.slice(-1)[0];
        html += `
            <div class="contact-item" data-id="${contact.id}" data-name="${contact.name}" data-avatar="${contact.avatar}">
                <img class="contact-avatar-img" src="${contact.avatarUrl}" alt="">
                <div class="contact-info">
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-status">${contact.status}</div>
                    ${lastMsg ? `<div class="contact-last-msg">${lastMsg.text.substring(0, 30)}${lastMsg.text.length > 30 ? '...' : ''}</div>` : ''}
                </div>
                ${lastMsg ? '<div class="contact-unread"></div>' : ''}
            </div>
        `;
    }

    html += `</div></div>`;
    return html;
}

// ========== РЕНДЕР ПРОФИЛЯ (с крутыми плюсами) ==========
function renderProfile() {
    const totalLikes = posts.reduce((s, p) => s + p.likes, 0);
    const totalComments = posts.reduce((s, p) => s + p.comments.length, 0);
    return `
        <div class="profile-header">
            <img class="profile-avatar-img" src="${currentUser.avatarUrl}" alt="">
            <div class="profile-name">${currentUser.name}</div>
            <div class="profile-id">ID: ${currentUser.id}</div>
        </div>
        <div class="stats-grid">
            <div class="stat-card"><div class="stat-number">${posts.length}</div><div class="stat-label">постов</div></div>
            <div class="stat-card"><div class="stat-number">${totalLikes}</div><div class="stat-label">лайков</div></div>
            <div class="stat-card"><div class="stat-number">${totalComments}</div><div class="stat-label">комментов</div></div>
            <div class="stat-card"><div class="stat-number">${Object.keys(privateChats).length}</div><div class="stat-label">диалогов</div></div>
        </div>
        <div class="settings-card">
            <div class="setting-row"><div class="setting-left"><i class="fas fa-moon"></i><span>Тёмная тема</span></div><div class="toggle-switch ${isDark ? 'active' : ''}" id="themeToggle"></div></div>
            <div class="setting-row"><div class="setting-left"><i class="fas fa-bell"></i><span>Push-уведомления</span></div><div class="toggle-switch active" id="pushToggle"></div></div>
            <div class="setting-row"><div class="setting-left"><i class="fas fa-comment-dots"></i><span>Уведомления чата</span></div><div class="toggle-switch active" id="chatNotificationsToggle"></div></div>
        </div>

        <div class="features-card">
            <div class="features-header">
                <i class="fas fa-rocket"></i>
                <span>Почему DemoApp?</span>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-globe"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Единая экосистема</div>
                    <div class="feature-desc">Лента, чат, каталог и личные сообщения в одном приложении</div>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-coins"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Экономия бюджета</div>
                    <div class="feature-desc">Разработка под iOS и Android из одного кода. В 3-5 раз дешевле нативного</div>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-bolt"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Быстрые обновления</div>
                    <div class="feature-desc">Публикация без ожидания модерации магазинов приложений</div>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-bell"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Push-уведомления</div>
                    <div class="feature-desc">Повышают возврат клиентов на 40% и удержание аудитории</div>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-heart"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Вовлекающий функционал</div>
                    <div class="feature-desc">Лайки, комментарии, реакции, личные чаты и ответы</div>
                </div>
            </div>
            <div class="feature-item">
                <div class="feature-icon"><i class="fas fa-rocket"></i></div>
                <div class="feature-text">
                    <div class="feature-title">Готовое решение</div>
                    <div class="feature-desc">Можно запустить через 2-3 недели с полной поддержкой 24/7</div>
                </div>
            </div>
        </div>

        <div class="price-card">
            <div class="price-amount">от 70 000 ₽</div>
            <div class="price-details">
                <span><i class="fas fa-clock"></i> 2-3 недели</span>
                <span><i class="fas fa-mobile-alt"></i> iOS + Android</span>
                <span><i class="fas fa-headset"></i> 24/7</span>
            </div>
        </div>
    `;
}

// ========== ЛАЙКИ ==========
function handleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        document.getElementById(`likes-${postId}`).textContent = post.likes;
        const icon = document.querySelector(`.like-post[data-id="${postId}"] i`);
        if (icon) icon.className = post.liked ? 'fas fa-heart' : 'far fa-heart';
        vibrate();
    }
}

function toggleComments(postId) {
    document.getElementById(`comments-${postId}`).classList.toggle('show');
}

// ========== КОММЕНТАРИИ ==========
let commentReplyTarget = null;

function sendComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const text = input.value.trim();
    if (!text) return;

    const post = posts.find(p => p.id === postId);

    if (commentReplyTarget && commentReplyTarget.postId === postId) {
        const comment = post.comments.find(c => c.id === commentReplyTarget.commentId);
        if (comment) {
            if (!comment.replies) comment.replies = [];
            comment.replies.push({ user: currentUser.name, text: text, time: "сейчас" });
            refreshComments(postId);
            showToast('Ответ добавлен');
        }
        clearCommentReply(postId);
    } else {
        const newComment = { id: nextCommentId++, user: currentUser.name, avatarUrl: currentUser.avatarUrl, text: text, time: "сейчас", replies: [], reaction: null };
        post.comments.push(newComment);
        refreshComments(postId);
    }

    input.value = '';
    document.getElementById(`comments-count-${postId}`).textContent = post.comments.length;
    vibrate();
}

function replyToComment(postId, commentId, userName) {
    commentReplyTarget = { postId, commentId, userName };
    const bar = document.getElementById(`comment-reply-bar-${postId}`);
    const text = document.getElementById(`comment-reply-text-${postId}`);
    text.textContent = `Ответ ${userName}`;
    bar.style.display = 'flex';
    document.getElementById(`comment-input-${postId}`).focus();
}

function clearCommentReply(postId) {
    commentReplyTarget = null;
    const bar = document.getElementById(`comment-reply-bar-${postId}`);
    if (bar) bar.style.display = 'none';
}

function addCommentReaction(postId, commentId, reaction) {
    const post = posts.find(p => p.id === postId);
    const comment = post.comments.find(c => c.id === commentId);
    if (comment) {
        comment.reaction = reaction;
        refreshComments(postId);
        vibrate();
    }
}

function refreshComments(postId) {
    const post = posts.find(p => p.id === postId);
    const commentsDiv = document.getElementById(`comments-${postId}`);
    let commentsHtml = '';
    for (let c of post.comments) {
        commentsHtml += `
            <div class="comment-item" data-comment-id="${c.id}">
                <div class="comment-header">
                    <img class="comment-avatar-img" src="${c.avatarUrl || getAvatarSVG(c.user[0], '#007aff', '#5856d6')}" alt="">
                    <div class="comment-meta">
                        <span class="comment-user">${c.user}</span>
                        <span class="comment-time">${c.time}</span>
                    </div>
                </div>
                <div class="comment-text">${c.text}</div>
                ${c.reaction ? `<div class="comment-reaction">${c.reaction}</div>` : ''}
                <div class="comment-actions">
                    <span class="comment-action-link" data-post="${postId}" data-comment="${c.id}" data-user="${c.user}"><i class="fas fa-reply"></i> Ответить</span>
                    <span class="comment-action-link comment-react-btn" data-post="${postId}" data-comment="${c.id}"><i class="far fa-smile"></i></span>
                </div>
        `;
        if (c.replies && c.replies.length) {
            for (let r of c.replies) {
                commentsHtml += `<div class="comment-replies"><div class="comment-header"><span class="comment-user">${r.user}</span><span class="comment-time">${r.time}</span></div><div class="comment-text">${r.text}</div></div>`;
            }
        }
        commentsHtml += `</div>`;
    }
    commentsHtml += `
        <div class="comment-form">
            <div class="comment-reply-bar" id="comment-reply-bar-${postId}" style="display:none;">
                <span><i class="fas fa-reply"></i> <span id="comment-reply-text-${postId}"></span></span>
                <i class="fas fa-times" id="comment-cancel-reply-${postId}"></i>
            </div>
            <div class="comment-input-row">
                <input type="text" class="comment-input" placeholder="Написать комментарий..." id="comment-input-${postId}">
                <button class="comment-send" data-id="${postId}"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    commentsDiv.innerHTML = commentsHtml;
    attachCommentEvents();
}

// ========== ЧАТ ==========
function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    let replyToData = null;
    if (replyTargetMsg && replyTargetMsg.type === 'chat') {
        const targetMsg = chatMessages.find(m => m.id === replyTargetMsg.msgId);
        if (targetMsg) {
            replyToData = { name: targetMsg.name, text: targetMsg.text };
        }
    }

    const newMsg = {
        id: nextChatId++,
        name: currentUser.name,
        avatar: currentUser.avatar,
        avatarUrl: currentUser.avatarUrl,
        text: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAdmin: false,
        reactions: [],
        replyTo: replyToData
    };
    chatMessages.push(newMsg);

    const area = document.getElementById('chatMessagesArea');
    let replyHtml = '';
    if (replyToData) {
        replyHtml = `<div class="chat-reply-preview"><i class="fas fa-reply"></i> ${replyToData.name}: ${replyToData.text.substring(0, 40)}</div>`;
    }

    const newHtml = `
        <div class="chat-message" data-msg-id="${newMsg.id}">
            <img class="chat-avatar-img" src="${newMsg.avatarUrl}" data-name="${newMsg.name}" data-avatar="${newMsg.avatar}" alt="">
            <div class="chat-bubble">
                <div class="chat-name">${newMsg.name}</div>
                ${replyHtml}
                <div class="chat-text">${newMsg.text}</div>
                <div class="chat-time">${newMsg.time}</div>
                <div class="chat-actions-bottom">
                    <span class="chat-action-link" data-id="${newMsg.id}" data-name="${newMsg.name}" data-text="${newMsg.text.replace(/"/g, '&quot;')}"><i class="fas fa-reply"></i> Ответить</span>
                    <span class="chat-action-link chat-react-btn" data-id="${newMsg.id}"><i class="far fa-smile"></i></span>
                </div>
            </div>
        </div>
    `;
    area.insertAdjacentHTML('beforeend', newHtml);
    input.value = '';
    area.scrollTop = area.scrollHeight;
    vibrate();

    clearReplyPreview();
    attachChatEvents();

    setTimeout(() => {
        const reply = {
            id: nextChatId++,
            name: "Администратор",
            avatar: "A",
            avatarUrl: getAvatarSVG("A", '#007aff', '#5856d6'),
            text: "Спасибо за сообщение!",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isAdmin: true,
            reactions: [],
            replyTo: null
        };
        chatMessages.push(reply);
        const replyHtmlBlock = `
            <div class="chat-message" data-msg-id="${reply.id}">
                <img class="chat-avatar-img" src="${reply.avatarUrl}" data-name="Администратор" data-avatar="A" alt="">
                <div class="chat-bubble">
                    <div class="chat-name">Администратор <i class="fas fa-check-circle" style="color:#007aff;"></i></div>
                    <div class="chat-text">${reply.text}</div>
                    <div class="chat-time">${reply.time}</div>
                    <div class="chat-actions-bottom">
                        <span class="chat-action-link" data-id="${reply.id}" data-name="Администратор" data-text="${reply.text.replace(/"/g, '&quot;')}"><i class="fas fa-reply"></i> Ответить</span>
                        <span class="chat-action-link chat-react-btn" data-id="${reply.id}"><i class="far fa-smile"></i></span>
                    </div>
                </div>
            </div>
        `;
        area.insertAdjacentHTML('beforeend', replyHtmlBlock);
        area.scrollTop = area.scrollHeight;
        if (chatNotificationsEnabled && pushEnabled) showNotification('Новое сообщение', `Администратор: ${reply.text}`);
        document.getElementById('chatBadge').style.display = 'block';
        attachChatEvents();
    }, 2000);
}

function addChatReaction(msgId, reaction) {
    const msg = chatMessages.find(m => m.id === msgId);
    if (msg) {
        if (!msg.reactions) msg.reactions = [];
        msg.reactions.push(reaction);
        const msgDiv = document.querySelector(`.chat-message[data-msg-id="${msgId}"]`);
        const bubble = msgDiv.querySelector('.chat-bubble');
        const counts = {};
        for (let r of msg.reactions) counts[r] = (counts[r] || 0) + 1;
        let reactionsHtml = '<div class="chat-reactions">';
        for (let [r, c] of Object.entries(counts)) reactionsHtml += `<span class="chat-reaction" data-msg="${msgId}" data-reaction="${r}">${r} ${c}</span>`;
        reactionsHtml += '</div>';
        const existing = bubble.querySelector('.chat-reactions');
        if (existing) existing.outerHTML = reactionsHtml;
        else {
            const actionsBottom = bubble.querySelector('.chat-actions-bottom');
            if (actionsBottom) bubble.insertBefore(createElementFromHTML(reactionsHtml), actionsBottom);
            else bubble.insertAdjacentHTML('beforeend', reactionsHtml);
        }
        vibrate();
        attachChatReactionEvents();
    }
}

function replyToChatMessage(msgId, name, text) {
    replyTargetMsg = { type: 'chat', msgId: msgId, name: name, text: text };
    document.getElementById('replyPreviewText').textContent = `Ответ ${name}`;
    document.getElementById('chatReplyPreviewBar').style.display = 'flex';
    document.getElementById('chatInput').focus();
}

function clearReplyPreview() {
    replyTargetMsg = null;
    const bar = document.getElementById('chatReplyPreviewBar');
    if (bar) bar.style.display = 'none';
}

// ========== ЛИЧНЫЕ СООБЩЕНИЯ ==========
function openPrivateChat(userId, userName, userAvatar) {
    if (!privateChats[userId]) {
        const contact = contacts.find(c => c.id === userId);
        privateChats[userId] = { user: { id: userId, name: userName, avatar: userAvatar, avatarUrl: contact?.avatarUrl || getAvatarSVG(userAvatar, '#007aff', '#5856d6') }, messages: [] };
    }

    currentPrivateUserId = userId;
    const content = document.getElementById('content');
    content.innerHTML = renderPrivateChat(userId);

    document.getElementById('tabbar').style.display = 'none';
    document.getElementById('appHeader').style.display = 'none';

    const container = document.getElementById('privateChatMessages');
    container.scrollTop = container.scrollHeight;

    document.getElementById('privateBackBtn').onclick = () => {
        if (activeTab === 'chat') {
            loadTab('chat');
        } else {
            showContacts();
        }
    };

    const sendBtn = document.getElementById('privateChatSend');
    const input = document.getElementById('privateChatInput');
    sendBtn.onclick = () => sendPrivateMessage(userId);
    input.onkeypress = (e) => { if (e.key === 'Enter') sendPrivateMessage(userId); };
    input.focus();
}

function sendPrivateMessage(userId) {
    const input = document.getElementById('privateChatInput');
    const text = input.value.trim();
    if (!text) return;

    if (!privateChats[userId]) {
        privateChats[userId] = { user: { id: userId, name: 'Пользователь', avatar: 'П', avatarUrl: getAvatarSVG('П', '#007aff', '#5856d6') }, messages: [] };
    }

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    privateChats[userId].messages.push({ text: text, sender: 'me', time: time });
    renderPrivateMessages(userId);
    input.value = '';
    vibrate();

    setTimeout(() => {
        const contactName = privateChats[userId].user.name;
        privateChats[userId].messages.push({ text: `Привет! Это демо-ответ от ${contactName}`, sender: 'them', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        renderPrivateMessages(userId);
        if (chatNotificationsEnabled && pushEnabled) showNotification(`Новое сообщение`, `${contactName}: Привет!`);
        document.getElementById('chatBadge').style.display = 'block';
    }, 1500);
}

function renderPrivateMessages(userId) {
    const container = document.getElementById('privateChatMessages');
    const msgs = privateChats[userId]?.messages || [];
    let html = '';
    for (let m of msgs) {
        html += `<div class="private-message ${m.sender === 'me' ? 'my' : ''}"><div class="private-bubble">${m.text}<div class="private-msg-time">${m.time}</div></div></div>`;
    }
    if (!msgs.length) html = '<div class="private-chat-empty">Напишите первое сообщение</div>';
    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
}

function showContacts() {
    const content = document.getElementById('content');
    content.innerHTML = renderContacts();

    document.getElementById('tabbar').style.display = 'none';
    document.getElementById('appHeader').style.display = 'none';

    document.getElementById('contactsBackBtn').onclick = () => {
        loadTab('chat');
    };

    document.querySelectorAll('.contact-item').forEach(item => {
        item.onclick = () => {
            openPrivateChat(parseInt(item.dataset.id), item.dataset.name, item.dataset.avatar);
        };
    });
}

// ========== ТОВАРЫ ==========
function showProductModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalImageWrap').innerHTML = `<img class="modal-image" src="${p.image}" alt="${p.name}">`;
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalSpec').innerHTML = `<i class="fas fa-microchip"></i> ${p.spec}`;
    document.getElementById('modalPrice').innerHTML = `${p.price} ${p.oldPrice ? `<span style="font-size:14px; text-decoration:line-through; color:#8e8e93;">${p.oldPrice}</span>` : ''}`;
    document.getElementById('productModal').classList.add('show');
    vibrate();
}

// ========== НАСТРОЙКИ ==========
function initTheme() {
    const toggle = document.getElementById('themeToggle');
    if (toggle) toggle.onclick = () => {
        toggle.classList.toggle('active');
        isDark = toggle.classList.contains('active');
        document.querySelector('.app').classList.toggle('dark', isDark);
        showToast(isDark ? 'Тёмная тема' : 'Светлая тема');
        vibrate();
    };
}

function initPush() {
    const toggle = document.getElementById('pushToggle');
    if (toggle) toggle.onclick = () => {
        toggle.classList.toggle('active');
        pushEnabled = toggle.classList.contains('active');
        if (pushEnabled && Notification.permission === 'default') Notification.requestPermission();
        showToast(pushEnabled ? 'Уведомления включены' : 'Уведомления выключены');
        vibrate();
    };
}

function initChatNotif() {
    const toggle = document.getElementById('chatNotificationsToggle');
    if (toggle) toggle.onclick = () => {
        toggle.classList.toggle('active');
        chatNotificationsEnabled = toggle.classList.contains('active');
        showToast(chatNotificationsEnabled ? 'Уведомления чата вкл' : 'Уведомления чата выкл');
        vibrate();
    };
}

// ========== ПРИВЯЗКА СОБЫТИЙ ==========
function attachFeedEvents() {
    document.querySelectorAll('.like-post').forEach(btn => btn.onclick = () => handleLike(parseInt(btn.dataset.id)));
    document.querySelectorAll('.toggle-comments').forEach(btn => btn.onclick = () => toggleComments(parseInt(btn.dataset.id)));
    document.querySelectorAll('.comment-send').forEach(btn => btn.onclick = () => sendComment(parseInt(btn.dataset.id)));
    attachCommentEvents();
}

function attachCommentEvents() {
    document.querySelectorAll('.comment-action-link').forEach(link => {
        if (link.classList.contains('comment-react-btn')) {
            link.onclick = (e) => {
                e.stopPropagation();
                const picker = document.getElementById('reactionPicker');
                picker.style.display = 'flex';
                const handler = (event) => {
                    const reaction = event.target.dataset.reaction;
                    if (reaction) {
                        addCommentReaction(parseInt(link.dataset.post), parseInt(link.dataset.comment), reaction);
                    }
                    picker.style.display = 'none';
                    document.removeEventListener('click', handler);
                };
                setTimeout(() => document.addEventListener('click', handler), 10);
            };
        } else {
            link.onclick = () => replyToComment(parseInt(link.dataset.post), parseInt(link.dataset.comment), link.dataset.user);
        }
    });
    document.querySelectorAll('[id^="comment-cancel-reply-"]').forEach(btn => {
        btn.onclick = () => {
            const postId = parseInt(btn.id.replace('comment-cancel-reply-', ''));
            clearCommentReply(postId);
        };
    });
    document.querySelectorAll('.comment-input').forEach(input => {
        input.onkeypress = (e) => {
            if (e.key === 'Enter') {
                const postId = parseInt(input.id.replace('comment-input-', ''));
                sendComment(postId);
            }
        };
    });
}

function attachCatalogEvents() {
    document.querySelectorAll('.product-card').forEach(card => card.onclick = () => showProductModal(parseInt(card.dataset.id)));
}

function attachChatEvents() {
    const sendBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    const cancelReply = document.getElementById('cancelReplyBtn');
    if (sendBtn) sendBtn.onclick = () => sendChatMessage();
    if (chatInput) chatInput.onkeypress = (e) => { if (e.key === 'Enter') sendChatMessage(); };
    if (cancelReply) cancelReply.onclick = () => clearReplyPreview();

    const contactsBtn = document.getElementById('contactsBtn');
    if (contactsBtn) contactsBtn.onclick = () => showContacts();

    document.querySelectorAll('.chat-avatar-img').forEach(av => {
        av.onclick = () => {
            const name = av.dataset.name;
            if (name && name !== currentUser.name && name !== 'Администратор') {
                const contact = contacts.find(c => c.name === name);
                if (contact) {
                    openPrivateChat(contact.id, contact.name, contact.avatar);
                } else {
                    const newId = Date.now();
                    openPrivateChat(newId, name, av.dataset.avatar);
                }
            } else if (name === 'Администратор') {
                showToast('С админом общайтесь в общем чате');
            }
        };
    });

    document.querySelectorAll('.chat-action-link').forEach(link => {
        if (link.classList.contains('chat-react-btn')) {
            link.onclick = (e) => {
                e.stopPropagation();
                const picker = document.getElementById('reactionPicker');
                picker.style.display = 'flex';
                const handler = (event) => {
                    const reaction = event.target.dataset.reaction;
                    if (reaction) {
                        addChatReaction(parseInt(link.dataset.id), reaction);
                    }
                    picker.style.display = 'none';
                    document.removeEventListener('click', handler);
                };
                setTimeout(() => document.addEventListener('click', handler), 10);
            };
        } else {
            link.onclick = () => replyToChatMessage(parseInt(link.dataset.id), link.dataset.name, link.dataset.text);
        }
    });

    const area = document.getElementById('chatMessagesArea');
    if (area) area.scrollTop = area.scrollHeight;
}

function attachChatReactionEvents() {
    document.querySelectorAll('.chat-reaction').forEach(react => {
        react.onclick = (e) => {
            e.stopPropagation();
            const msgId = parseInt(react.dataset.msg);
            const reaction = react.dataset.reaction;
            if (msgId && reaction) {
                addChatReaction(msgId, reaction);
            }
        };
    });
}

// ========== МОДАЛКИ ==========
function initModals() {
    const closeModal = document.getElementById('closeModal');
    const productModal = document.getElementById('productModal');
    const orderBtn = document.getElementById('orderBtn');

    if (closeModal) closeModal.onclick = () => productModal.classList.remove('show');
    if (orderBtn) orderBtn.onclick = () => { showToast('Заказ оформлен!'); productModal.classList.remove('show'); vibrate(); };

    productModal.onclick = (e) => { if (e.target === productModal) productModal.classList.remove('show'); };
}

function createElementFromHTML(html) {
    const div = document.createElement('div');
    div.innerHTML = html.trim();
    return div.firstChild;
}

// ========== ТАБЫ ==========
function loadTab(tab) {
    activeTab = tab;
    const content = document.getElementById('content');
    const tabbar = document.getElementById('tabbar');
    const header = document.getElementById('appHeader');

    tabbar.style.display = 'flex';
    header.style.display = 'block';

    if (tab === 'feed') { 
        content.innerHTML = renderFeed(); 
        attachFeedEvents(); 
    }
    else if (tab === 'catalog') { 
        content.innerHTML = renderCatalog(); 
        attachCatalogEvents(); 
    }
    else if (tab === 'chat') { 
        content.innerHTML = renderChat(); 
        attachChatEvents(); 
        document.getElementById('chatBadge').style.display = 'none';
    }
    else if (tab === 'profile') { 
        content.innerHTML = renderProfile(); 
        initTheme(); 
        initPush(); 
        initChatNotif(); 
    }

    document.querySelectorAll('.tab-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.tab === tab) item.classList.add('active');
    });
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
function init() {
    initModals();
    loadTab('feed');
    setTimeout(() => { if (Notification.permission === 'default') Notification.requestPermission(); }, 1000);
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.onclick = () => { vibrate(); loadTab(tab.dataset.tab); };
    });
}

document.addEventListener('DOMContentLoaded', init);