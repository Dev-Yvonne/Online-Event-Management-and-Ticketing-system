const { useState } = React;

const EventPlatform = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const events = [
    { id: 1, title: "Tech Innovators Summit 2026", date: "June 12", price: "$49", loc: "San Francisco", img: "https://images.unsplash.com/photo-1515165562835-cb8b60bb5fa9?auto=format&fit=crop&w=900&q=80" },
    { id: 2, title: "Neon Nights Music Fest", date: "July 05", price: "$85", loc: "Miami", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
    { id: 3, title: "Global Culinary Expo", date: "August 20", price: "Free", loc: "New York", img: "https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=900&q=80" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600 tracking-tight">EVENTO</div>
        <div className="hidden md:flex space-x-8 font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition">Explore</a>
          <a href="#" className="hover:text-indigo-600 transition">Pricing</a>
          <a href="#" className="hover:text-indigo-600 transition">Host an Event</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-slate-600">🔍</button>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="px-6 py-16 md:py-24 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Experiences that <span className="text-indigo-600">stick with you.</span>
        </h1>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          Discover, book, and manage world-class events. From local workshops to global concerts, we've got your ticket ready.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition">Browse Events</button>
          <button className="bg-white border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition">List Your Event</button>
        </div>
      </header>

      {/* Interactive Event Grid */}
      <main className="px-6 max-w-7xl mx-auto pb-20">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Upcoming Events</h2>
          <div className="flex space-x-2 bg-slate-200 p-1 rounded-lg text-sm font-semibold">
            {['All', 'Music', 'Tech', 'Food'].map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-md transition ${activeCategory === cat ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map(event => (
            <div key={event.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
              <div className="relative overflow-hidden">
                <img src={event.img} alt={event.title} className="w-full h-52 object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600">
                  {event.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition">{event.title}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-slate-500 text-sm"><span className="mr-2">📅</span> {event.date}, 2026</div>
                  <div className="flex items-center text-slate-500 text-sm"><span className="mr-2">📍</span> {event.loc}</div>
                </div>
                <button className="w-full py-3 bg-slate-50 text-slate-900 font-bold rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition">
                  Get Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<EventPlatform />);
