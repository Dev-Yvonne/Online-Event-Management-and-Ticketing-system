const state = {
  currentUser: null,
  authMode: 'login',
  events: [
    {
      id: 'evt-001',
      title: 'City Lights Music Festival',
      category: 'Music',
      date: '2026-06-18',
      time: '18:30',
      venue: 'Skyline Arena',
      description: 'A weekend of world-class artists, immersive stages, and premium networking lounges.',
      image: 'https://images.unsplash.com/photo-1515165562835-cb8b60bb5fa9?auto=format&fit=crop&w=900&q=80',
      tickets: [
        { type: 'General Admission', price: 45, available: 220 },
        { type: 'VIP Pass', price: 120, available: 58 },
      ],
      organizer: 'Pulse Events',
      rating: 4.8,
      reviews: [
        { name: 'Amelia', rating: 5, feedback: 'Amazing production and seamless entry.' },
      ],
      sales: 278,
    },
    {
      id: 'evt-002',
      title: 'Creative Startup Summit',
      category: 'Business',
      date: '2026-07-04',
      time: '09:00',
      venue: 'Innovation Hall',
      description: 'Connect with founders, mentors, and investors during a full day of talks and workshops.',
      image: 'https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=900&q=80',
      tickets: [
        { type: 'Standard', price: 89, available: 120 },
        { type: 'Workshop Pass', price: 160, available: 42 },
      ],
      organizer: 'GrowthHub',
      rating: 4.6,
      reviews: [
        { name: 'Jordan', rating: 4, feedback: 'Great networking and actionable sessions.' },
      ],
      sales: 146,
    },
    {
      id: 'evt-003',
      title: 'Gourmet Food Market',
      category: 'Food',
      date: '2026-08-12',
      time: '12:00',
      venue: 'Harbor Marketplace',
      description: 'Explore artisanal foods, sip curated beverages, and enjoy live chef demonstrations.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
      tickets: [
        { type: 'Entry Ticket', price: 25, available: 200 },
        { type: 'Tasting Bundle', price: 55, available: 90 },
      ],
      organizer: 'MarketWave',
      rating: 4.7,
      reviews: [
        { name: 'Taylor', rating: 5, feedback: 'Fantastic variety of vendors and lively atmosphere.' },
      ],
      sales: 188,
    },
  ],
  users: [
    { id: 'usr-001', name: 'Alex Green', email: 'alex@eventflow.com', password: 'password123', role: 'attendee', bookings: [], reviews: [] },
    { id: 'usr-002', name: 'Maya Chen', email: 'maya@eventflow.com', password: 'organizer2026', role: 'organizer', bookings: [], reviews: [] },
    { id: 'usr-003', name: 'Dana Cole', email: 'admin@eventflow.com', password: 'adminpass', role: 'admin', bookings: [], reviews: [] },
  ],
  bookings: [],
  notifications: [],
};

const elements = {
  eventList: document.getElementById('event-list'),
  authModal: document.getElementById('auth-modal'),
  authBody: document.getElementById('auth-body'),
  eventModal: document.getElementById('event-modal'),
  eventDetail: document.getElementById('event-detail'),
  notificationModal: document.getElementById('notification-modal'),
  notificationContent: document.getElementById('notification-content'),
};

const saveState = () => {
  localStorage.setItem('eventflowState', JSON.stringify({ currentUser: state.currentUser, users: state.users, events: state.events, bookings: state.bookings }));
};

const loadState = () => {
  const stored = localStorage.getItem('eventflowState');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      state.currentUser = parsed.currentUser;
      state.users = parsed.users;
      state.events = parsed.events;
      state.bookings = parsed.bookings;
    } catch (error) {
      console.error('Could not load state', error);
    }
  }
};

const openModal = (modal) => modal.classList.remove('hidden');
const closeModal = (modal) => modal.classList.add('hidden');

const showNotification = (title, message) => {
  elements.notificationContent.innerHTML = `<h3>${title}</h3><p>${message}</p>`;
  openModal(elements.notificationModal);
};

const renderEvents = () => {
  elements.eventList.innerHTML = state.events.map((event) => {
    return `
      <article class="event-card">
        <img src="${event.image}" alt="${event.title}" />
        <div class="event-card-body">
          <span class="chip">${event.category}</span>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
          <div class="event-meta">
            <span>${event.date} · ${event.time}</span>
            <span>${event.venue}</span>
            <span>Rating ${event.rating.toFixed(1)}</span>
          </div>
          <div class="event-actions">
            <button class="btn btn-primary" onclick="viewEvent('${event.id}')">View details</button>
            <button class="btn btn-secondary" onclick="quickBook('${event.id}')">Quick book</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
};

const getCurrentUser = () => state.currentUser ? state.users.find((user) => user.email === state.currentUser.email) : null;

const renderAuthForm = () => {
  const mode = state.authMode;
  if (mode === 'login') {
    elements.authBody.innerHTML = `
      <form id="login-form">
        <label>Email</label><input type="email" name="email" placeholder="you@example.com" required />
        <label>Password</label><input type="password" name="password" placeholder="Enter password" required />
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
      <p>Need an account? Switch to register.</p>
    `;
    document.getElementById('login-form').addEventListener('submit', handleLogin);
  } else {
    elements.authBody.innerHTML = `
      <form id="register-form">
        <label>Full name</label><input type="text" name="name" placeholder="Your full name" required />
        <label>Email</label><input type="email" name="email" placeholder="you@example.com" required />
        <label>Password</label><input type="password" name="password" placeholder="Create password" required />
        <label>Role</label>
        <select name="role">
          <option value="attendee">Attendee</option>
          <option value="organizer">Organizer</option>
        </select>
        <button type="submit" class="btn btn-primary">Register</button>
      </form>
      <p>Already have an account? Switch to login.</p>
    `;
    document.getElementById('register-form').addEventListener('submit', handleRegister);
  }
};

const handleLogin = (event) => {
  event.preventDefault();
  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const user = state.users.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password);
  if (!user) {
    showNotification('Login failed', 'Please check your email and password.');
    return;
  }
  state.currentUser = { email: user.email };
  saveState();
  closeModal(elements.authModal);
  showNotification('Welcome back!', `Hello ${user.name}, you are logged in as ${user.role}.`);
  renderEvents();
};

const handleRegister = (event) => {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const role = form.role.value;
  if (state.users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    showNotification('Registration failed', 'An account with this email already exists.');
    return;
  }
  const newUser = { id: `usr-${Date.now()}`, name, email, password, role, bookings: [], reviews: [] };
  state.users.push(newUser);
  state.currentUser = { email: newUser.email };
  saveState();
  closeModal(elements.authModal);
  showNotification('Account created', `Welcome ${name}! You can now book events and manage your profile.`);
  renderEvents();
};

const viewEvent = (eventId) => {
  const event = state.events.find((item) => item.id === eventId);
  if (!event) return;
  elements.eventDetail.innerHTML = `
    <article>
      <div class="event-card-body">
        <span class="chip">${event.category}</span>
        <h2>${event.title}</h2>
        <p>${event.description}</p>
        <div class="event-meta">
          <span>${event.date} · ${event.time}</span>
          <span>${event.venue}</span>
          <span>Organizer ${event.organizer}</span>
        </div>
        <div class="ticket-callout">
          <strong>Ticket options</strong>
          ${event.tickets.map((ticket, index) => `<div class="control-row"><label>${ticket.type} — $${ticket.price}</label><span>Available: ${ticket.available}</span></div>`).join('')}
        </div>
        <button class="btn btn-primary" onclick="openBooking('${event.id}')">Book tickets</button>
      </div>
      <div>
        <h3>Reviews</h3>
        ${event.reviews.map((review) => `
          <div class="review-card">
            <strong>${review.name} · ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</strong>
            <p>${review.feedback}</p>
          </div>
        `).join('')}
        <button class="btn btn-secondary" onclick="writeReview('${event.id}')">Submit feedback</button>
      </div>
    </article>
  `;
  openModal(elements.eventModal);
};

const quickBook = (eventId) => {
  const event = state.events.find((item) => item.id === eventId);
  if (!event) return;
  if (!state.currentUser) {
    showNotification('Login needed', 'Please login or register to complete your booking.');
    openModal(elements.authModal);
    return;
  }
  openBooking(eventId);
};

const openBooking = (eventId) => {
  if (!state.currentUser) {
    openModal(elements.authModal);
    return;
  }
  const event = state.events.find((item) => item.id === eventId);
  const user = getCurrentUser();
  elements.eventDetail.innerHTML = `
    <article>
      <div class="event-card-body">
        <span class="chip">${event.category}</span>
        <h2>Book tickets for ${event.title}</h2>
        <p>${event.venue} · ${event.date} · ${event.time}</p>
        <form id="booking-form">
          <label>Select ticket type</label>
          <select name="ticketType" required>
            ${event.tickets.map((ticket) => `<option value="${ticket.type}" data-price="${ticket.price}">${ticket.type} — $${ticket.price}</option>`).join('')}
          </select>
          <label>Quantity</label>
          <input type="number" name="quantity" min="1" max="10" value="1" required />
          <div class="ticket-callout">
            <strong>Total</strong>
            <p id="booking-total">$${event.tickets[0].price}</p>
          </div>
          <button class="btn btn-primary" type="submit">Complete purchase</button>
        </form>
      </div>
    </article>
  `;
  const form = document.getElementById('booking-form');
  const totalEl = document.getElementById('booking-total');
  const ticketSelect = form.ticketType;
  const quantityInput = form.quantity;
  const updateTotal = () => {
    const price = Number(ticketSelect.selectedOptions[0].dataset.price);
    const quantity = Number(quantityInput.value);
    totalEl.textContent = `$${price * quantity}`;
  };
  ticketSelect.addEventListener('input', updateTotal);
  quantityInput.addEventListener('input', updateTotal);
  form.addEventListener('submit', (eventSubmit) => {
    eventSubmit.preventDefault();
    bookTicket(eventId, ticketSelect.value, Number(quantityInput.value));
  });
  openModal(elements.eventModal);
};

const bookTicket = (eventId, ticketType, quantity) => {
  const event = state.events.find((item) => item.id === eventId);
  const ticket = event.tickets.find((item) => item.type === ticketType);
  if (!ticket || ticket.available < quantity) {
    showNotification('Booking error', 'Requested ticket quantity is not available.');
    return;
  }
  ticket.available -= quantity;
  event.sales += quantity;
  const user = getCurrentUser();
  const bookingRef = `TK-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
  const booking = {
    id: `bkg-${Date.now()}`,
    eventId,
    userId: user.id,
    ticketType,
    quantity,
    total: ticket.price * quantity,
    ref: bookingRef,
    date: new Date().toLocaleString(),
  };
  user.bookings.push(booking);
  state.bookings.push(booking);
  saveState();
  renderEvents();
  elements.eventDetail.innerHTML = `
    <div class="event-card-body">
      <h2>Booking confirmed</h2>
      <p>Your tickets are ready — save the reference and show it at entry.</p>
      <div class="ticket-callout">
        <strong>Reference</strong>
        <p>${bookingRef}</p>
      </div>
      <div class="ticket-callout">
        <strong>Event</strong>
        <p>${event.title}</p>
        <p>${ticketType} · Quantity: ${quantity} · Total: $${booking.total}</p>
      </div>
      <pre class="ticket-code">${generateQRCode(bookingRef)}</pre>
      <button class="btn btn-secondary" onclick="closeModal(elements.eventModal)">Close</button>
    </div>
  `;
};

const generateQRCode = (text) => {
  return `QR:${text.split('').map((char) => (char.charCodeAt(0) % 2 === 0 ? '■' : '□')).join('')}`;
};

const writeReview = (eventId) => {
  const event = state.events.find((item) => item.id === eventId);
  if (!state.currentUser) {
    openModal(elements.authModal);
    return;
  }
  elements.eventDetail.innerHTML = `
    <div class="event-card-body">
      <h2>Share your experience</h2>
      <p>Leave a rating for ${event.title}</p>
      <form id="review-form">
        <label>Your rating (1-5)</label>
        <input type="number" name="rating" min="1" max="5" value="5" required />
        <label>Feedback</label>
        <textarea name="feedback" rows="4" placeholder="Tell us what you loved..." required></textarea>
        <button class="btn btn-primary" type="submit">Submit review</button>
      </form>
    </div>
  `;
  document.getElementById('review-form').addEventListener('submit', (eventSubmit) => {
    eventSubmit.preventDefault();
    const rating = Number(eventSubmit.target.rating.value);
    const feedback = eventSubmit.target.feedback.value.trim();
    const user = getCurrentUser();
    event.reviews.push({ name: user.name, rating, feedback });
    event.rating = Number((event.reviews.reduce((sum, review) => sum + review.rating, 0) / event.reviews.length).toFixed(1));
    saveState();
    renderEvents();
    viewEvent(eventId);
    showNotification('Thank you', 'Your review has been recorded.');
  });
};

const bindEvents = () => {
  document.getElementById('open-login').addEventListener('click', () => {
    state.authMode = 'login';
    renderAuthForm();
    openModal(elements.authModal);
  });
  document.getElementById('open-register').addEventListener('click', () => {
    state.authMode = 'register';
    renderAuthForm();
    openModal(elements.authModal);
  });
  document.getElementById('close-auth').addEventListener('click', () => closeModal(elements.authModal));
  document.getElementById('close-event').addEventListener('click', () => closeModal(elements.eventModal));
  document.getElementById('close-notification').addEventListener('click', () => closeModal(elements.notificationModal));
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.authMode = tab.dataset.mode;
      document.querySelectorAll('.tab').forEach((button) => button.classList.toggle('active', button.dataset.mode === state.authMode));
      renderAuthForm();
    });
  });
  document.getElementById('reserve-now').addEventListener('click', () => document.querySelector('#events').scrollIntoView({ behavior: 'smooth' }));
};

window.viewEvent = viewEvent;
window.quickBook = quickBook;
window.openBooking = openBooking;
window.writeReview = writeReview;

const init = () => {
  loadState();
  renderEvents();
  bindEvents();
  if (state.currentUser) {
    showNotification('Welcome back', `You are signed in as ${getCurrentUser().name}.`);
  }
};

init();
