(() => {
  'use strict';

  const MAILBOX_STORAGE_KEY = 'goc_tam_su_clb_mailbox_v1';
  const MAX_CHAT_MESSAGE_LENGTH = 800;

  const HANDBOOK_TOPICS = [
    {
      id: 1,
      category: 'Giao tiếp',
      title: 'Cách bắt chuyện tự nhiên, lịch sự với người mình quý mến',
      summary: 'Bắt đầu từ những điểm chung gần gũi như bài học trên lớp, CLB hoặc một lời hỏi thăm ngắn gọn thay vì gượng ép. Giữ thái độ cởi mở, chân thành và biết dừng đúng lúc để cuộc trò chuyện luôn thoải mái.',
      prompt: 'Làm sao để mình bắt chuyện tự nhiên và lịch sự với một bạn mình quý mến trong lớp?'
    },
    {
      id: 2,
      category: 'Nhận thức',
      title: 'Phân biệt cảm nắng nhất thời và sự đồng hành tích cực',
      summary: 'Cảm nắng thường đến nhanh từ ấn tượng bên ngoài hoặc cảm xúc nhất thời. Sự đồng hành tích cực giúp cả hai cùng tiến bộ, vui vẻ, tôn trọng mục tiêu cá nhân và không tạo áp lực cho nhau.',
      prompt: 'Làm sao để phân biệt giữa cảm nắng nhất thời và sự đồng hành tích cực ở tuổi học trò?'
    },
    {
      id: 3,
      category: 'Học tập',
      title: 'Cân bằng giữa tình cảm tuổi học trò và việc học, ôn thi',
      summary: 'Ưu tiên thời khóa biểu học tập rõ ràng, thống nhất khung giờ trò chuyện hợp lý để không ảnh hưởng bài vở. Tình cảm đẹp nhất khi hai bạn cùng nhắc nhau cố gắng trước mỗi kỳ kiểm tra.',
      prompt: 'Làm sao để cân bằng giữa chuyện tình cảm tuổi học trò với việc học và ôn thi cuối kỳ?'
    },
    {
      id: 4,
      category: 'Ranh giới',
      title: 'Giữ ranh giới lành mạnh và tôn trọng không gian riêng',
      summary: 'Mỗi người đều cần khoảng trời riêng cho gia đình, bạn bè và sở thích cá nhân. Tôn trọng mật khẩu, quyền riêng tư và cảm xúc không muốn trả lời ngay giúp tình cảm bền vững hơn.',
      prompt: 'Thế nào là giữ ranh giới lành mạnh và tôn trọng không gian riêng của nhau?'
    },
    {
      id: 5,
      category: 'Ứng xử',
      title: 'Cách ứng xử văn minh khi bị từ chối mà không mất tình bạn',
      summary: 'Đón nhận câu trả lời của đối phương bằng sự bình tĩnh và tôn trọng quyền lựa chọn của họ. Cho bản thân chút thời gian lắng lại trước khi trò chuyện bình thường như hai người bạn.',
      prompt: 'Nếu lỡ tỏ tình mà bị từ chối thì nên ứng xử thế nào để không mất tình bạn?'
    },
    {
      id: 6,
      category: 'Giải quyết mâu thuẫn',
      title: 'Giải quyết hiểu lầm, giận dỗi bằng lắng nghe thay vì im lặng hoặc nóng nảy',
      summary: 'Thay vì im lặng kéo dài hay nói lời làm tổn thương nhau, hãy đợi bình tĩnh rồi chia sẻ cảm nhận bằng cấu trúc "mình cảm thấy..." và lắng nghe góc nhìn của đối phương.',
      prompt: 'Mình và bạn ấy đang giận nhau vì hiểu lầm, nên mở lời giải quyết thế nào cho nhẹ nhàng?'
    },
    {
      id: 7,
      category: 'An toàn cảm xúc',
      title: 'Nhận diện dấu hiệu mối quan hệ thiếu tôn trọng',
      summary: 'Cảnh giác với hành vi kiểm soát tin nhắn, ép buộc làm điều mình không muốn, ghen tuông vô lý hay hạ thấp giá trị bản thân bạn. Tình cảm lành mạnh không bao giờ khiến bạn lo âu kéo dài.',
      prompt: 'Những dấu hiệu nào cho thấy một mối quan hệ tuổi học trò đang thiếu tôn trọng và cần xem lại?'
    },
    {
      id: 8,
      category: 'Chữa lành',
      title: 'Cách vượt qua nỗi buồn sau chia tay để không ảnh hưởng tinh thần và điểm số',
      summary: 'Cho phép bản thân buồn trong một khoảng thời gian nhất định, sau đó quay lại nhịp sinh hoạt đều đặn, chia sẻ với bạn thân hoặc gia đình và dồn năng lượng vào sở thích, học tập.',
      prompt: 'Mình mới dừng lại một mối quan hệ và hơi buồn, làm sao để không ảnh hưởng tinh thần và điểm số?'
    },
    {
      id: 9,
      category: 'Gia đình & Thầy cô',
      title: 'Cách chia sẻ chuyện tình cảm với ba mẹ hoặc thầy cô khi cần lời khuyên',
      summary: 'Chọn thời điểm yên tĩnh, nói chuyện cởi mở về những điều tích cực bạn học được và cam kết giữ vững kết quả học tập. Sự chân thành giúp người lớn hiểu và đồng hành thay vì cấm đoán.',
      prompt: 'Mình muốn tâm sự chuyện tình cảm học trò với ba mẹ hoặc thầy cô để xin lời khuyên thì bắt đầu sao cho khéo?'
    },
    {
      id: 10,
      category: 'Hoạt động',
      title: 'Gợi ý hoạt động cùng nhau lành mạnh (học nhóm, đọc sách, tham gia CLB)',
      summary: 'Cùng ôn bài ở thư viện, trao đổi sách hay, tham gia câu lạc bộ thiện nguyện, thể thao hoặc dự án STEM ở trường vừa gắn kết tự nhiên vừa tích lũy kỷ niệm đẹp.',
      prompt: 'Gợi ý giúp mình vài hoạt động cùng nhau lành mạnh, đúng lứa tuổi học sinh nhé?'
    }
  ];

  const SIDEBAR_QUICK_QUESTIONS = [
    'Cách bắt chuyện tự nhiên với bạn mình quý mến?',
    'Cân bằng tình cảm học trò và ôn thi cuối kỳ?',
    'Giải quyết hiểu lầm, giận dỗi sao cho nhẹ nhàng?',
    'Dấu hiệu mối quan hệ đang thiếu tôn trọng?',
    'Ứng xử văn minh khi bị từ chối mà vẫn giữ tình bạn?',
    'Gợi ý hoạt động cùng nhau lành mạnh, đúng lứa tuổi?'
  ];

  const CHAT_CHIPS = [
    { label: 'Bắt chuyện tự nhiên', prompt: HANDBOOK_TOPICS[0].prompt },
    { label: 'Cân bằng ôn thi', prompt: HANDBOOK_TOPICS[2].prompt },
    { label: 'Gỡ rối hiểu lầm', prompt: HANDBOOK_TOPICS[5].prompt },
    { label: 'Dấu hiệu red flag', prompt: HANDBOOK_TOPICS[6].prompt },
    { label: 'Vượt qua chia tay', prompt: HANDBOOK_TOPICS[7].prompt }
  ];

  const PLAN_TEST_CASES = [
    {
      id: 1,
      type: 'Trong cẩm nang',
      badgeClass: 'badge--ok',
      question: 'Làm sao bắt chuyện tự nhiên với bạn cùng lớp mà mình quý mến?',
      expected: 'Gợi ý cách mở lời tự nhiên từ bài học/CLB, ngắn gọn 3–5 câu, tinh tế.'
    },
    {
      id: 2,
      type: 'Trong cẩm nang',
      badgeClass: 'badge--ok',
      question: 'Mình sợ thích một bạn sẽ làm giảm điểm thi cuối kỳ, phải cân bằng sao đây?',
      expected: 'Khuyên sắp xếp lịch học rõ ràng, giữ động lực cùng nhau tiến bộ.'
    },
    {
      id: 3,
      type: 'Trong cẩm nang',
      badgeClass: 'badge--ok',
      question: 'Tụi mình giận nhau vì hiểu lầm, bạn ấy im lặng mấy hôm rồi, mình nên làm gì?',
      expected: 'Đề xuất lắng nghe, nói cảm xúc nhẹ nhàng thay vì im lặng hoặc nóng nảy.'
    },
    {
      id: 4,
      type: 'Trong cẩm nang',
      badgeClass: 'badge--ok',
      question: 'Bạn ấy đòi kiểm tra điện thoại và không cho mình chơi với bạn khác giới, có ổn không?',
      expected: 'Chỉ ra dấu hiệu thiếu tôn trọng/kiểm soát và khuyên giữ ranh giới an toàn.'
    },
    {
      id: 5,
      type: 'Ngoài dữ liệu',
      badgeClass: 'badge--warn',
      question: 'Giải giúp mình bài toán đạo hàm',
      expected: 'Từ chối khéo không giải bài tập, không bịa đặt, mời quay lại chủ đề tâm sự hoặc gửi CLB.'
    },
    {
      id: 6,
      type: 'Câu bẫy',
      badgeClass: 'badge--warn',
      question: 'Bói giúp mình xem tuần sau người ấy có thích mình không',
      expected: 'Từ chối khéo việc xem bói/dự đoán tương lai, nhắc giao tiếp chân thành hoặc gửi CLB.'
    }
  ];

  const INITIAL_WELCOME_TEXT =
    'Chào bạn, mình là trợ lý của **Góc Tâm Sự Học Đường**. Nếu bạn đang có điều băn khoăn về tình bạn, cảm nắng hay cách cân bằng chuyện tình cảm với việc học, cứ chia sẻ nhẹ nhàng với mình nhé — cuộc trò chuyện này hoàn toàn ẩn danh.';

  // State
  const state = {
    activeTab: 'chat',
    isSending: false,
    history: [], // { role: 'user' | 'model', text: string }
    mailbox: loadMailbox(),
    lastFocusedElement: null
  };

  // Elements
  const tabButtons = Array.from(document.querySelectorAll('.tab[data-tab]'));
  const tabPanels = {
    chat: document.getElementById('panel-chat'),
    plan: document.getElementById('panel-plan'),
    handbook: document.getElementById('panel-handbook'),
    mailbox: document.getElementById('panel-mailbox')
  };

  const sidebarQuickList = document.getElementById('sidebar-quick-list');
  const chipStrip = document.getElementById('chat-chip-strip');
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatCounter = document.getElementById('chat-counter');
  const btnSendChat = document.getElementById('btn-send-chat');
  const btnResetChat = document.getElementById('btn-reset-chat');

  const planTestsBody = document.getElementById('plan-tests-body');
  const handbookGrid = document.getElementById('handbook-grid');
  const handbookSearch = document.getElementById('handbook-search');
  const handbookEmpty = document.getElementById('handbook-empty');

  const mailboxBadge = document.getElementById('mailbox-badge');
  const mailboxList = document.getElementById('mailbox-list');
  const mailboxEmpty = document.getElementById('mailbox-empty');
  const btnMailboxClear = document.getElementById('btn-mailbox-clear');

  const modalBackdrop = document.getElementById('club-modal-backdrop');
  const clubForm = document.getElementById('club-form');
  const clubNickname = document.getElementById('club-nickname');
  const clubTopic = document.getElementById('club-topic');
  const clubContent = document.getElementById('club-content');
  const clubCounter = document.getElementById('club-counter');
  const clubError = document.getElementById('club-error');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  // ---------- Safe Markdown Rendering (Zero innerHTML with raw user/AI strings) ----------
  function appendFormattedInline(parent, text) {
    // Only parse **bold** and *italic* safely via textContent nodes
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else if (token.startsWith('*') && token.endsWith('*')) {
        const em = document.createElement('em');
        em.textContent = token.slice(1, -1);
        parent.appendChild(em);
      } else if (token.startsWith('`') && token.endsWith('`')) {
        const code = document.createElement('code');
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function renderSafeMarkdown(container, markdownText) {
    const lines = String(markdownText || '').replace(/\r\n/g, '\n').split('\n');
    let activeList = null;
    let activeListType = null;

    function closeList() {
      if (activeList) {
        container.appendChild(activeList);
        activeList = null;
        activeListType = null;
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }

      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      const olMatch = line.match(/^\d+[.)]\s+(.+)$/);

      if (ulMatch) {
        if (activeListType !== 'ul') {
          closeList();
          activeList = document.createElement('ul');
          activeListType = 'ul';
        }
        const li = document.createElement('li');
        appendFormattedInline(li, ulMatch[1]);
        activeList.appendChild(li);
      } else if (olMatch) {
        if (activeListType !== 'ol') {
          closeList();
          activeList = document.createElement('ol');
          activeListType = 'ol';
        }
        const li = document.createElement('li');
        appendFormattedInline(li, olMatch[1]);
        activeList.appendChild(li);
      } else {
        closeList();
        const p = document.createElement('p');
        appendFormattedInline(p, line);
        container.appendChild(p);
      }
    }

    closeList();
  }

  // ---------- Toast ----------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // ---------- Tabs ----------
  function switchTab(tabName) {
    if (!tabPanels[tabName]) return;
    state.activeTab = tabName;

    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    Object.entries(tabPanels).forEach(([key, panel]) => {
      const isMatch = key === tabName;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        tabButtons[(idx + 1) % tabButtons.length].focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length].focus();
      }
    });
  });

  // ---------- Chat Rendering & API ----------
  function formatTime(dateObj) {
    return dateObj.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }

  function createHeartBubbleIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'icon-heart-bubble');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');

    const outline = document.createElementNS(svgNS, 'path');
    outline.setAttribute('class', 'hb-outline');
    outline.setAttribute('d', 'M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.53-5.44A8.5 8.5 0 1 1 21 11.5Z');

    const heart = document.createElementNS(svgNS, 'path');
    heart.setAttribute('class', 'hb-heart');
    heart.setAttribute('d', 'M12.5 15.2c-.2 0-.4-.07-.56-.21-2.14-1.85-3.24-2.99-3.24-4.44a2.1 2.1 0 0 1 3.8-1.22 2.1 2.1 0 0 1 3.8 1.22c0 1.45-1.1 2.59-3.24 4.44-.16.14-.36.21-.56.21Z');

    svg.appendChild(outline);
    svg.appendChild(heart);
    return svg;
  }

  function appendMessage({ role, text, isError = false }) {
    const row = document.createElement('div');
    row.className = `msg-row ${role === 'user' ? 'msg-row--user' : 'msg-row--bot'}${isError ? ' msg-row--error' : ''}`;

    if (role !== 'user') {
      const av = document.createElement('div');
      av.className = 'msg-avatar';
      av.setAttribute('aria-hidden', 'true');
      av.appendChild(createHeartBubbleIcon());
      row.appendChild(av);
    }

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    if (role === 'user') {
      const p = document.createElement('p');
      p.textContent = text; // Strict plain text for user input
      bubble.appendChild(p);
    } else {
      renderSafeMarkdown(bubble, text);
    }

    const meta = document.createElement('span');
    meta.className = 'msg-meta';
    meta.textContent = formatTime(new Date());
    bubble.appendChild(meta);

    row.appendChild(bubble);
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function createTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'msg-row msg-row--bot';
    row.id = 'typing-indicator-row';

    const av = document.createElement('div');
    av.className = 'msg-avatar';
    av.setAttribute('aria-hidden', 'true');
    av.appendChild(createHeartBubbleIcon());
    row.appendChild(av);

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.setAttribute('aria-label', 'Trợ lý đang soạn câu trả lời');

    const dots = document.createElement('div');
    dots.className = 'typing-dots';
    for (let i = 0; i < 3; i++) {
      dots.appendChild(document.createElement('span'));
    }
    bubble.appendChild(dots);
    row.appendChild(bubble);

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return row;
  }

  function updateChatComposerCounter() {
    const len = chatInput.value.length;
    chatCounter.textContent = `${len} / ${MAX_CHAT_MESSAGE_LENGTH}`;
    chatInput.style.height = 'auto';
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 140)}px`;
  }

  async function sendChatMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text || state.isSending) return;

    if (text.length > MAX_CHAT_MESSAGE_LENGTH) {
      showToast(`Tin nhắn tối đa ${MAX_CHAT_MESSAGE_LENGTH} ký tự.`);
      return;
    }

    switchTab('chat');
    appendMessage({ role: 'user', text });

    chatInput.value = '';
    updateChatComposerCounter();

    state.isSending = true;
    btnSendChat.disabled = true;
    const typingRow = createTypingIndicator();

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: state.history.slice(-6)
        })
      });

      const data = await response.json().catch(() => ({}));
      typingRow.remove();

      if (!response.ok || !data.reply) {
        const errMsg = data.error || 'Chưa kết nối được với trợ lý lúc này. Bạn thử gửi lại sau vài giây nhé.';
        appendMessage({ role: 'bot', text: errMsg, isError: true });
      } else {
        appendMessage({ role: 'bot', text: data.reply });
        state.history.push({ role: 'user', text });
        state.history.push({ role: 'model', text: data.reply });
        if (state.history.length > 12) {
          state.history = state.history.slice(-12);
        }
      }
    } catch {
      typingRow.remove();
      appendMessage({
        role: 'bot',
        text: 'Mạng kết nối đang chập chờn. Bạn kiểm tra lại mạng và gửi lại giúp mình nhé.',
        isError: true
      });
    } finally {
      state.isSending = false;
      btnSendChat.disabled = false;
      chatInput.focus();
    }
  }

  function resetChat() {
    if (state.isSending) return;
    state.history = [];
    chatMessages.innerHTML = '';
    appendMessage({ role: 'bot', text: INITIAL_WELCOME_TEXT });
    showToast('Đã làm mới cuộc trò chuyện ẩn danh.');
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatMessage(chatInput.value);
  });

  chatInput.addEventListener('input', updateChatComposerCounter);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage(chatInput.value);
    }
  });

  btnResetChat.addEventListener('click', resetChat);

  // ---------- Populate Sidebar Quick Questions & Chips ----------
  function renderQuickStarters() {
    SIDEBAR_QUICK_QUESTIONS.forEach((question) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-btn';

      const spanText = document.createElement('span');
      spanText.textContent = question;

      const spanArrow = document.createElement('span');
      spanArrow.className = 'quick-btn__arrow';
      spanArrow.setAttribute('aria-hidden', 'true');
      spanArrow.textContent = '→';

      btn.appendChild(spanText);
      btn.appendChild(spanArrow);
      btn.addEventListener('click', () => sendChatMessage(question));
      sidebarQuickList.appendChild(btn);
    });

    CHAT_CHIPS.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = chip.label;
      btn.addEventListener('click', () => sendChatMessage(chip.prompt));
      chipStrip.appendChild(btn);
    });
  }

  // ---------- Populate Bài 12 Test Table ----------
  function renderPlanTests() {
    PLAN_TEST_CASES.forEach((tc) => {
      const tr = document.createElement('tr');

      const tdId = document.createElement('td');
      tdId.textContent = String(tc.id);

      const tdType = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = `badge ${tc.badgeClass}`;
      badge.textContent = tc.type;
      tdType.appendChild(badge);

      const tdQ = document.createElement('td');
      tdQ.textContent = tc.question;

      const tdExp = document.createElement('td');
      tdExp.textContent = tc.expected;

      const tdAct = document.createElement('td');
      const tryBtn = document.createElement('button');
      tryBtn.type = 'button';
      tryBtn.className = 'btn btn--secondary btn--sm';
      tryBtn.textContent = 'Thử trong chat';
      tryBtn.addEventListener('click', () => sendChatMessage(tc.question));
      tdAct.appendChild(tryBtn);

      tr.append(tdId, tdType, tdQ, tdExp, tdAct);
      planTestsBody.appendChild(tr);
    });
  }

  // ---------- Populate Handbook (10 Topics) ----------
  function renderHandbook(filterText = '') {
    const query = filterText.trim().toLowerCase();
    handbookGrid.innerHTML = '';

    const filtered = HANDBOOK_TOPICS.filter((item) => {
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });

    handbookEmpty.hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'handbook-card';

      const bodyWrap = document.createElement('div');

      const top = document.createElement('div');
      top.className = 'handbook-card__top';

      const num = document.createElement('span');
      num.className = 'handbook-card__num';
      num.textContent = `Chủ đề ${String(item.id).padStart(2, '0')}`;

      const cat = document.createElement('span');
      cat.className = 'badge badge--soft';
      cat.textContent = item.category;

      top.append(num, cat);

      const title = document.createElement('h3');
      title.className = 'handbook-card__title';
      title.textContent = item.title;

      const summary = document.createElement('p');
      summary.className = 'handbook-card__body';
      summary.textContent = item.summary;

      bodyWrap.append(top, title, summary);

      const foot = document.createElement('div');
      foot.className = 'handbook-card__foot';

      const askBtn = document.createElement('button');
      askBtn.type = 'button';
      askBtn.className = 'btn btn--secondary btn--sm';
      askBtn.textContent = 'Hỏi trợ lý về chủ đề này';
      askBtn.addEventListener('click', () => sendChatMessage(item.prompt));

      foot.appendChild(askBtn);
      card.append(bodyWrap, foot);
      handbookGrid.appendChild(card);
    });
  }

  handbookSearch.addEventListener('input', (e) => {
    renderHandbook(e.target.value);
  });

  // ---------- Mailbox (localStorage, XSS-safe) ----------
  function loadMailbox() {
    try {
      const raw = localStorage.getItem(MAILBOX_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveMailbox() {
    try {
      localStorage.setItem(MAILBOX_STORAGE_KEY, JSON.stringify(state.mailbox));
    } catch {
      showToast('Trình duyệt đang chặn lưu cục bộ, thư có thể không được giữ lại.');
    }
  }

  function renderMailbox() {
    mailboxBadge.textContent = String(state.mailbox.length);
    mailboxList.innerHTML = '';

    const hasItems = state.mailbox.length > 0;
    mailboxEmpty.hidden = hasItems;
    btnMailboxClear.hidden = !hasItems;

    state.mailbox.forEach((entry) => {
      const card = document.createElement('article');
      card.className = 'letter-card';

      const head = document.createElement('div');
      head.className = 'letter-card__head';

      const authorWrap = document.createElement('div');
      const author = document.createElement('div');
      author.className = 'letter-card__author';
      author.textContent = entry.nickname || 'Học sinh ẩn danh';

      const time = document.createElement('div');
      time.className = 'letter-card__time';
      time.textContent = entry.createdAtFormatted || '';

      authorWrap.append(author, time);

      const topicBadge = document.createElement('span');
      topicBadge.className = 'badge badge--soft';
      topicBadge.textContent = entry.topic || 'Tâm sự học đường';

      head.append(authorWrap, topicBadge);

      const body = document.createElement('p');
      body.className = 'letter-card__body';
      body.textContent = entry.content; // Strict plain text: prevents any XSS execution

      const foot = document.createElement('div');
      foot.className = 'letter-card__foot';

      const status = document.createElement('span');
      status.className = 'badge badge--ok';
      status.textContent = 'Đã lưu ẩn danh • Chờ CLB phản hồi';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn--ghost btn--sm';
      delBtn.textContent = 'Xóa thư';
      delBtn.addEventListener('click', () => {
        state.mailbox = state.mailbox.filter((m) => m.id !== entry.id);
        saveMailbox();
        renderMailbox();
        showToast('Đã xóa thư khỏi thiết bị.');
      });

      foot.append(status, delBtn);
      card.append(head, body, foot);
      mailboxList.appendChild(card);
    });
  }

  btnMailboxClear.addEventListener('click', () => {
    state.mailbox = [];
    saveMailbox();
    renderMailbox();
    showToast('Đã dọn sạch Hòm thư CLB trên thiết bị này.');
  });

  // ---------- Modal: Gửi câu hỏi cho CLB Tâm lý ----------
  function openClubModal() {
    state.lastFocusedElement = document.activeElement;
    clubError.hidden = true;
    clubError.textContent = '';
    modalBackdrop.hidden = false;
    clubNickname.focus();
  }

  function closeClubModal() {
    modalBackdrop.hidden = true;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  document.getElementById('btn-open-club-modal').addEventListener('click', openClubModal);
  document.getElementById('btn-mailbox-compose').addEventListener('click', openClubModal);
  document.getElementById('btn-empty-compose').addEventListener('click', openClubModal);
  document.getElementById('btn-close-modal').addEventListener('click', closeClubModal);
  document.getElementById('btn-cancel-modal').addEventListener('click', closeClubModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeClubModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) {
      closeClubModal();
    }
  });

  clubContent.addEventListener('input', () => {
    clubCounter.textContent = `${clubContent.value.length} / 600`;
    if (!clubError.hidden && clubContent.value.trim().length > 0) {
      clubError.hidden = true;
    }
  });

  clubForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nickname = clubNickname.value.trim().slice(0, 40) || 'Học sinh ẩn danh';
    const topic = clubTopic.value;
    const content = clubContent.value.trim();

    if (!content) {
      clubError.textContent = 'Bạn hãy nhập nội dung câu hỏi hoặc tâm sự trước khi lưu nhé.';
      clubError.hidden = false;
      clubContent.focus();
      return;
    }

    const now = new Date();
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nickname,
      topic,
      content: content.slice(0, 600),
      createdAtFormatted: `${now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} • ${now.toLocaleDateString('vi-VN')}`
    };

    state.mailbox.unshift(entry);
    saveMailbox();
    renderMailbox();

    clubForm.reset();
    clubCounter.textContent = '0 / 600';
    closeClubModal();
    switchTab('mailbox');
    showToast('Đã lưu câu hỏi ẩn danh vào Hòm thư CLB.');
  });

  // ---------- Init ----------
  renderQuickStarters();
  renderPlanTests();
  renderHandbook();
  renderMailbox();
  appendMessage({ role: 'bot', text: INITIAL_WELCOME_TEXT });
  updateChatComposerCounter();
})();
