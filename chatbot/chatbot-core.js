(function () {
  const STORAGE_TICKETS = 'ns_chatbot_tickets';
  const STORAGE_ESCALATIONS = 'ns_chatbot_escalations';

  function safeParse(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null') || [];
    } catch (err) {
      return [];
    }
  }

  function saveState(key, value) {
    localStorage.setItem(key, JSON.stringify(value || []));
  }

  function getCurrentUser() {
    if (window.getCurrentUser) return window.getCurrentUser();
    try {
      const raw = localStorage.getItem('nscompiler_user');
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function buildId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function normalizeText(value) {
    return String(value || '').trim().toLowerCase();
  }

  const knowledgeBase = [
    {
      title: 'Login and credentials',
      keywords: ['login', 'sign in', 'password', 'user id', 'userid'],
      answer: 'Use your assigned NS COMPILER user ID and password on the login page. Admin IDs include NS-2603 and NS-2605, managers include NS-2604 and NS-2607, employees include NS-2601, NS-2609, NS-2611, and students use STD-1001 / STD-1002 / STD-1003.'
    },
    {
      title: 'Password reset',
      keywords: ['forgot password', 'reset password', 'change password', 'password reset'],
      answer: 'To reset your password, go to the forgot password page and follow the OTP flow. After that you can set a new password on reset-password.html.'
    },
    {
      title: 'Student account creation',
      keywords: ['student create', 'new student', 'add student', 'student account'],
      answer: 'Admins can create student accounts from admin/users.html. Enter a unique user id, name, password and student details, then submit the form.'
    },
    {
      title: 'Manager approval',
      keywords: ['approval', 'manager approval', 'manager review'],
      answer: 'Managers can view approvals and team details from the manager dashboard. If the chatbot cannot answer your question, it will escalate the issue to a manager for review.'
    },
    {
      title: 'Course access',
      keywords: ['course', 'active course', 'courses', 'learn', 'roadmap'],
      answer: 'Active courses are available on the student dashboard and student courses pages. You can track course progress, roadmaps and practice tasks from the student menu.'
    }
  ];

  function findKnowledgeAnswer(message) {
    const text = normalizeText(message);
    for (const item of knowledgeBase) {
      if (item.keywords.some(keyword => text.includes(keyword))) {
        return item.answer;
      }
    }
    return null;
  }

  function createElement(tag, options = {}) {
    const el = document.createElement(tag);
    if (options.className) el.className = options.className;
    if (options.text) el.textContent = options.text;
    if (options.html) el.innerHTML = options.html;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([key, value]) => el.setAttribute(key, value));
    }
    return el;
  }

  function getTickets() {
    return safeParse(STORAGE_TICKETS);
  }

  function getEscalations() {
    return safeParse(STORAGE_ESCALATIONS);
  }

  function addTicket(data) {
    const tickets = getTickets();
    tickets.unshift(data);
    saveState(STORAGE_TICKETS, tickets);
  }

  function addEscalation(data) {
    const escalations = getEscalations();
    escalations.unshift(data);
    saveState(STORAGE_ESCALATIONS, escalations);
  }

  function createChatbotWidget() {
    const container = createElement('div', { className: 'ns-chatbot-widget', attrs: { 'aria-live': 'polite' } });

    const toggleButton = createElement('button', { className: 'ns-chatbot-toggle', html: '<span class="ns-ai-toggle-label">NS AI</span>', attrs: { 'aria-label': 'Open NS AI assistant' } });
    const panel = createElement('div', { className: 'ns-chatbot-panel ns-chatbot-hidden', attrs: { role: 'dialog', 'aria-label': 'NS AI Assistant' } });
    const header = createElement('div', { className: 'ns-chatbot-header' });
    const headerTitle = createElement('div', { html: '<h3>NS AI Assistant</h3><small>Help for students and new users</small>' });
    const closeButton = createElement('button', { className: 'ns-chatbot-close', html: '&times;' });
    header.appendChild(headerTitle);
    header.appendChild(closeButton);

    const messages = createElement('div', { className: 'ns-chatbot-messages' });
    const actions = createElement('div', { className: 'ns-chatbot-actions' });
    const quickHelp = createElement('div', { className: 'ns-chatbot-quick-help' });
    const ticketList = createElement('div', { className: 'ns-chatbot-ticket-list' });
    const footerNote = createElement('div', { className: 'ns-chatbot-footer-note', text: 'Your privacy is maintained: no private app data is shared outside this browser.' });

    const inputRow = createElement('div', { className: 'ns-chatbot-input-row' });
    const inputField = createElement('input', { className: 'ns-chatbot-input', attrs: { placeholder: 'Ask a question about NS COMPILER...' } });
    const sendButton = createElement('button', { className: 'ns-chatbot-button ns-chatbot-send', text: 'Send' });
    inputRow.appendChild(inputField);
    inputRow.appendChild(sendButton);

    const ticketButton = createElement('button', { className: 'ns-chatbot-button', text: 'Raise Ticket' });
    const escalateButton = createElement('button', { className: 'ns-chatbot-button', text: 'Escalate to Manager' });
    actions.appendChild(ticketButton);
    actions.appendChild(escalateButton);

    const widgetBody = createElement('div');
    widgetBody.appendChild(header);
    widgetBody.appendChild(messages);
    widgetBody.appendChild(actions);
    widgetBody.appendChild(quickHelp);
    widgetBody.appendChild(ticketList);
    widgetBody.appendChild(inputRow);
    widgetBody.appendChild(footerNote);

    panel.appendChild(widgetBody);
    container.appendChild(toggleButton);
    container.appendChild(panel);
    document.body.appendChild(container);

    const user = getCurrentUser();
    const isAuthenticated = Boolean(localStorage.getItem('ns_auth_token') || localStorage.getItem('nscompiler_token'));
    const userName = isAuthenticated ? (user?.name || 'Guest') : 'Guest';

    function addMessage(text, role) {
      const message = createElement('div', { className: `ns-chatbot-message ${role}`, text });
      messages.appendChild(message);
      messages.scrollTop = messages.scrollHeight;
    }

    function showQuickHelp() {
      quickHelp.innerHTML = '<strong>Try these questions:</strong>';
      const items = [
        'How do I reset my password?',
        'Where can I add a new student?',
        'How do I access course content?',
        'What does admin dashboard show?'
      ];
      items.forEach(text => {
        const tag = createElement('button', { className: 'ns-chatbot-button', text });
        tag.addEventListener('click', () => {
          inputField.value = text;
          sendButton.click();
        });
        quickHelp.appendChild(tag);
      });
    }

    function renderTickets() {
      ticketList.innerHTML = '<strong>Recent tickets / escalations</strong>';
      const tickets = getTickets().slice(0, 2);
      const escalations = getEscalations().slice(0, 2);
      const combined = [...tickets, ...escalations].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3);
      if (!combined.length) {
        ticketList.innerHTML += '<p style="color: var(--ns-chatbot-muted);">No recent tickets or escalations.</p>';
        return;
      }
      combined.forEach(item => {
        const itemNode = createElement('div', { className: 'ns-chatbot-ticket-item' });
        itemNode.innerHTML = `<strong>${item.subject || 'Support request'}</strong><span>${item.status || 'PENDING'} • ${item.source || 'Chat'} • ${new Date(item.createdAt).toLocaleString()}</span>`;
        ticketList.appendChild(itemNode);
      });
    }

    function storeSupportRequest(subject, description, type) {
      const payload = {
        id: buildId(type || 'ticket'),
        userId: (isAuthenticated ? (user?.userId || 'GUEST') : 'GUEST'),
        userName: (isAuthenticated ? userName : 'Guest'),
        role: (isAuthenticated ? (user?.role || 'GUEST') : 'GUEST'),
        page: window.location.pathname,
        subject,
        description,
        status: 'PENDING',
        source: type === 'escalation' ? 'Escalation' : 'Ticket',
        createdAt: Date.now()
      };
      if (type === 'escalation') {
        addEscalation(payload);
      } else {
        addTicket(payload);
      }
      renderTickets();
      return payload;
    }

    function handleUserQuery(query) {
      if (!query) return;
      addMessage(query, 'user');
      const answer = findKnowledgeAnswer(query);
      const normalized = normalizeText(query);
      if (answer) {
        addMessage(answer, 'bot');
      } else {
        addMessage('I’m not sure about that. I can escalate this to a manager or you can raise a ticket for admin review.', 'bot');
      }
      if (answer === null) {
        const escalate = createElement('button', { className: 'ns-chatbot-button', text: 'Escalate this question' });
        escalate.addEventListener('click', () => {
          const request = storeSupportRequest('Escalated question', query, 'escalation');
          addMessage(`Escalation recorded: ${request.id}. A manager will review it soon.`, 'bot');
        });
        actions.appendChild(escalate);
        escalate.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function openWidget() {
      panel.classList.remove('ns-chatbot-hidden');
      toggleButton.setAttribute('aria-expanded', 'true');
    }

    function closeWidget() {
      panel.classList.add('ns-chatbot-hidden');
      toggleButton.setAttribute('aria-expanded', 'false');
    }

    toggleButton.addEventListener('click', () => {
      if (panel.classList.contains('ns-chatbot-hidden')) {
        openWidget();
      } else {
        closeWidget();
      }
    });

    closeButton.addEventListener('click', closeWidget);

    function submitQuestion() {
      const value = inputField.value.trim();
      if (!value) return;
      handleUserQuery(value);
      inputField.value = '';
    }

    sendButton.addEventListener('click', submitQuestion);
    inputField.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        submitQuestion();
      }
    });

    ticketButton.addEventListener('click', () => {
      const subject = prompt('Enter a short subject for your ticket:');
      if (!subject) return;
      const description = prompt('Describe the issue or question in a few lines:');
      if (!description) return;
      const ticket = storeSupportRequest(subject, description, 'ticket');
      addMessage(`Ticket raised: ${ticket.id}. Admin review will follow shortly.`, 'bot');
    });

    escalateButton.addEventListener('click', () => {
      const query = prompt('What question should the manager review?');
      if (!query) return;
      const escalation = storeSupportRequest('Manager escalation', query, 'escalation');
      addMessage(`Escalation recorded: ${escalation.id}. A manager will be notified.`, 'bot');
    });

    showQuickHelp();
    renderTickets();
    // Friendly greeting: show specific name only for admins; students and guests see a generic label
    (function() {
      const role = (isAuthenticated ? (user?.role || '') : '').toString().toUpperCase();
      let greetingName = 'Guest';
      if (role === 'ADMIN') {
        greetingName = userName || 'Admin';
      } else if (role === 'STUDENT') {
        greetingName = 'Student';
      } else if (userName) {
        // Other logged-in users see their first name when available, otherwise a generic "User"
        const parts = userName.split(' ');
        greetingName = parts[0] || 'User';
      }
      addMessage(`Hello ${greetingName}! I can help with NS COMPILER FAQs, ticket creation, and manager escalations.`, 'bot');
    })();
    openWidget();
    window.dispatchEvent(new Event('nsChatbotReady'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatbotWidget);
  } else {
    createChatbotWidget();
  }

  window.nsChatbot = {
    getTickets,
    getEscalations,
    addTicket: storeSupportRequest,
    findKnowledgeAnswer,
    getCurrentUser
  };
})();
