const events = [
  {
    id: 1,
    title: 'Tech Innovators Summit 2026',
    date: 'June 12',
    price: '$49',
    loc: 'San Francisco',
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1515165562835-cb8b60bb5fa9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Neon Nights Music Fest',
    date: 'July 05',
    price: '$85',
    loc: 'Miami',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Global Culinary Expo',
    date: 'August 20',
    price: 'Free',
    loc: 'New York',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Urban Beats Showcase',
    date: 'September 10',
    price: '$65',
    loc: 'Los Angeles',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
];

const eventGrid = document.getElementById('event-grid');
const tabs = document.querySelectorAll('.filter-tabs .tab');

const renderEvents = (filter = 'All') => {
  const filtered = filter === 'All' ? events : events.filter((event) => event.category === filter);
  eventGrid.innerHTML = filtered
    .map(
      (event) => `
      <article class="event-card">
        <img src="${event.image}" alt="${event.title}" />
        <div class="event-card-content">
          <h3>${event.title}</h3>
          <div class="event-meta">
            <span>📅 ${event.date}</span>
            <span>📍 ${event.loc}</span>
          </div>
          <button>Get Tickets — ${event.price}</button>
        </div>
      </article>
    `
    )
    .join('');
};

const filterEvents = (category) => {
  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.textContent === category);
  });
  renderEvents(category);
};

renderEvents();
