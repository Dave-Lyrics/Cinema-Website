// Sample movie data
const moviesData = {
  nowShowing: [
    {
      id: 1,
      title: "Quantum Nexus",
      genre: "Sci-Fi, Action",
      duration: "2h 28m",
      rating: "4.8",
      description: "In a world where parallel dimensions collide, a quantum physicist must navigate through multiple realities to save humanity from an interdimensional threat.",
      poster: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM", "11:00 PM"]
    },
    {
      id: 2,
      title: "Mystic Gardens",
      genre: "Fantasy, Adventure",
      duration: "2h 15m",
      rating: "4.6",
      description: "A young botanist discovers a hidden world within an ancient garden, where magical creatures and plants hold the key to saving both worlds.",
      poster: "https://images.pexels.com/photos/8263345/pexels-photo-8263345.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["11:00 AM", "2:15 PM", "6:00 PM", "9:15 PM"]
    },
    {
      id: 3,
      title: "Neon Nights",
      genre: "Action, Thriller",
      duration: "2h 05m",
      rating: "4.7",
      description: "In the neon-lit streets of a cyberpunk metropolis, a rogue detective uncovers a conspiracy that reaches the highest levels of corporate power.",
      poster: "https://images.pexels.com/photos/7991311/pexels-photo-7991311.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["12:00 PM", "3:00 PM", "6:30 PM", "10:00 PM"]
    },
    {
      id: 4,
      title: "Stellar Horizons",
      genre: "Space Opera, Drama",
      duration: "2h 45m",
      rating: "4.9",
      description: "A crew of space explorers embarks on humanity's first journey to another galaxy, facing challenges that test their courage and unity.",
      poster: "https://images.pexels.com/photos/8263366/pexels-photo-8263366.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["10:30 AM", "2:30 PM", "7:00 PM", "10:30 PM"]
    },
    {
      id: 5,
      title: "Urban Legends",
      genre: "Horror, Mystery",
      duration: "1h 52m",
      rating: "4.3",
      description: "A group of friends investigates the truth behind local urban legends, only to discover that some myths are terrifyingly real.",
      poster: "https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["7:00 PM", "9:30 PM", "11:45 PM"]
    },
    {
      id: 6,
      title: "Ocean's Echo",
      genre: "Adventure, Family",
      duration: "1h 58m",
      rating: "4.5",
      description: "A marine biologist and her daughter discover an ancient underwater civilization while researching coral reef restoration.",
      poster: "https://images.pexels.com/photos/8263384/pexels-photo-8263384.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["11:30 AM", "2:45 PM", "5:30 PM", "8:00 PM"]
    }
  ],
  comingSoon: [
    {
      id: 7,
      title: "Time Weavers",
      genre: "Sci-Fi, Romance",
      duration: "2h 12m",
      rating: "TBD",
      description: "Two lovers separated by centuries find a way to communicate through time, changing the course of history itself.",
      poster: "https://images.pexels.com/photos/7991447/pexels-photo-7991447.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "March 15, 2025"
    },
    {
      id: 8,
      title: "Dragon's Crown",
      genre: "Fantasy, Epic",
      duration: "2h 35m",
      rating: "TBD",
      description: "In a realm where dragons once ruled, a young blacksmith discovers they are the last dragonlord and must unite the kingdoms against an ancient evil.",
      poster: "https://images.pexels.com/photos/8263347/pexels-photo-8263347.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "April 22, 2025"
    },
    {
      id: 9,
      title: "Digital Dreams",
      genre: "Thriller, Tech",
      duration: "2h 08m",
      rating: "TBD",
      description: "In a world where dreams can be recorded and shared, a dream architect must navigate a nightmare that threatens to trap minds forever.",
      poster: "https://images.pexels.com/photos/7991663/pexels-photo-7991663.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "May 10, 2025"
    },
    {
      id: 10,
      title: "The Last Symphony",
      genre: "Drama, Music",
      duration: "2h 20m",
      rating: "TBD",
      description: "A aging conductor struggles to complete his final symphony while dealing with memory loss and the changing world of classical music.",
      poster: "https://images.pexels.com/photos/8263389/pexels-photo-8263389.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "June 5, 2025"
    }
  ]
};

// Global variables
let selectedMovie = null;
let selectedShowtime = null;
let selectedSeats = [];
const ticketPrice = 12;

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const movieModal = document.getElementById('movieModal');
const bookingModal = document.getElementById('bookingModal');
const movieSearch = document.getElementById('movieSearch');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {

  /*
  ✅ **Summary of the Code:**

### 🖥️ What is `DOMContentLoaded`?

When you open a webpage, the browser does 2 main things:

1. **Loads the HTML** (the structure: `<h1>`, `<p>`, `<div>`, etc.)
2. **Loads everything else** (CSS, images, JavaScript, fonts, etc.)

---

### 🟢 `DOMContentLoaded` event

This event **fires** when the browser has finished loading the **HTML only**.

That means:

* All elements (`div`, `h1`, `button`) are ready to be used in JavaScript.
* But images, videos, CSS files may **still be loading**.

---

### 🔑 Why we use it

If you run JavaScript **too early** (before HTML exists), it will fail. Example:

```js
document.getElementById("btn").addEventListener("click", () => {
    alert("Hello");
});
```

If the browser hasn’t created `<button id="btn">Click me</button>` yet, JavaScript won’t find it.

So we wrap code inside:

```js
document.addEventListener("DOMContentLoaded", () => {
    // Safe to use DOM elements here
    console.log("HTML is ready!");
});
```

This makes sure:
✅ HTML is ready
❌ We don’t have to wait for images, CSS, etc.

---

### 🆚 Difference with `load`

* `DOMContentLoaded` → Fires when HTML is done.
* `window.onload` → Fires when **everything** (HTML + CSS + images + videos) is loaded.

---

👉 For most projects, **`DOMContentLoaded` is enough** because we only need the HTML to be ready before running JavaScript.

---


*/
  loadMovies();
  setupEventListeners();
  setupNavigation();
});

// Setup navigation
function setupNavigation() {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
      // Close mobile menu
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Load movies into the DOM
function loadMovies() {
  const nowShowingGrid = document.getElementById('nowShowingGrid');
  const comingSoonGrid = document.getElementById('comingSoonGrid');

  // Load now showing movies
  nowShowingGrid.innerHTML = moviesData.nowShowing.map(movie => createMovieCard(movie)).join('');
  
  // Load coming soon movies
  comingSoonGrid.innerHTML = moviesData.comingSoon.map(movie => createComingSoonCard(movie)).join('');
}

// Create movie card HTML
function createMovieCard(movie) {
  const stars = '★'.repeat(Math.floor(movie.rating)) + '☆'.repeat(5 - Math.floor(movie.rating));
  
  return `
    <div class="movie-card" onclick="openMovieModal(${movie.id})">
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-overlay"></div>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-genre">${movie.genre}</p>
        <div class="movie-rating">
          <span class="rating-stars">${stars}</span>
          <span class="rating-text">${movie.rating}/5</span>
        </div>
        <p class="movie-description">${movie.description}</p>
      </div>
    </div>
  `;
}

// Create coming soon card HTML
function createComingSoonCard(movie) {
  return `
    <div class="movie-card">
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-overlay"></div>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-genre">${movie.genre}</p>
        <div class="movie-rating">
          <span class="rating-text">Coming ${movie.releaseDate}</span>
        </div>
        <p class="movie-description">${movie.description}</p>
      </div>
    </div>
  `;
}

// Setup event listeners
function setupEventListeners() {
  // Movie modal close
  document.querySelector('.close').addEventListener('click', closeMovieModal);
  document.querySelector('.booking-close').addEventListener('click', closeBookingModal);
  
  // Close modals when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target === movieModal) {
      closeMovieModal();
    }
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  // Search functionality
  movieSearch.addEventListener('input', function() {
    filterMovies(this.value);
  });

  // CTA button
  document.querySelector('.cta-btn').addEventListener('click', function() {
    document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
  });

  // Book tickets button
  document.getElementById('bookTicketsBtn').addEventListener('click', function() {
    if (selectedSeats.length > 0) {
      bookTickets();
    }
  });
}

// Open movie modal
function openMovieModal(movieId) {
  const movie = moviesData.nowShowing.find(m => m.id === movieId);
  if (!movie) return;

  selectedMovie = movie;
  
  // Populate modal content
  document.getElementById('modalPoster').src = movie.poster;
  document.getElementById('modalTitle').textContent = movie.title;
  document.getElementById('modalGenre').textContent = movie.genre;
  document.getElementById('modalDuration').textContent = movie.duration;
  document.getElementById('modalRating').textContent = movie.rating + '/5';
  document.getElementById('modalDescription').textContent = movie.description;

  // Create showtime buttons
  const showtimeButtons = document.getElementById('showtimeButtons');
  showtimeButtons.innerHTML = movie.showtimes.map(time => 
    `<button class="showtime-btn" onclick="selectShowtime('${time}')">${time}</button>`
  ).join('');

  movieModal.style.display = 'block';
}

// Close movie modal
function closeMovieModal() {
  movieModal.style.display = 'none';
  selectedMovie = null;
}

// Select showtime and open booking modal
function selectShowtime(time) {
  selectedShowtime = time;
  openBookingModal();
}

// Open booking modal
function openBookingModal() {
  if (!selectedMovie || !selectedShowtime) return;

  document.getElementById('bookingMovieTitle').textContent = selectedMovie.title;
  document.getElementById('bookingShowtime').textContent = `${selectedShowtime} - ${selectedMovie.duration}`;

  generateSeatingChart();
  updateBookingSummary();
  
  bookingModal.style.display = 'flex';

}

// Close booking modal
function closeBookingModal() {
  bookingModal.style.display = 'none';
  selectedSeats = [];
  selectedShowtime = null;
}

// Generate seating chart
function generateSeatingChart() {
  const seatingChart = document.getElementById('seatingChart');
  const rows = 8;
  const seatsPerRow = 10;
  let seatHTML = '';

  for (let row = 0; row < rows; row++) {
    for (let seat = 0; seat < seatsPerRow; seat++) {
      const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
      const isOccupied = Math.random() < 0.3; // 30% chance of being occupied
      const seatClass = isOccupied ? 'occupied' : 'available';
      
      seatHTML += `
        <div class="seat ${seatClass}" 
             data-seat="${seatId}" 
             onclick="selectSeat('${seatId}')">
          ${seatId}
        </div>
      `;
    }
  }
  
  seatingChart.innerHTML = seatHTML;
}

// Select/deselect seat
function selectSeat(seatId) {
  const seatElement = document.querySelector(`[data-seat="${seatId}"]`);
  
  if (seatElement.classList.contains('occupied')) {
    return; // Can't select occupied seats
  }
  
  if (seatElement.classList.contains('selected')) {
    // Deselect seat
    seatElement.classList.remove('selected');
    seatElement.classList.add('available');
    selectedSeats = selectedSeats.filter(seat => seat !== seatId);
  } else {
    // Select seat
    seatElement.classList.remove('available');
    seatElement.classList.add('selected');
    selectedSeats.push(seatId);
  }
  
  updateBookingSummary();
}

// Update booking summary
function updateBookingSummary() {
  const selectedSeatsDisplay = document.getElementById('selectedSeatsDisplay');
  const totalPrice = document.getElementById('totalPrice');
  const bookTicketsBtn = document.getElementById('bookTicketsBtn');
  
  if (selectedSeats.length > 0) {
    selectedSeatsDisplay.textContent = selectedSeats.join(', ');
    totalPrice.textContent = (selectedSeats.length * ticketPrice).toFixed(2);
    bookTicketsBtn.disabled = false;
  } else {
    selectedSeatsDisplay.textContent = 'None';
    totalPrice.textContent = '0.00';
    bookTicketsBtn.disabled = true;
  }
}

// Book tickets
function bookTickets() {
  const confirmation = confirm(
    `Confirm booking for:\n\n` +
    `Movie: ${selectedMovie.title}\n` +
    `Showtime: ${selectedShowtime}\n` +
    `Seats: ${selectedSeats.join(', ')}\n` +
    `Total: $${(selectedSeats.length * ticketPrice).toFixed(2)}`
  );
  
  if (confirmation) {
    alert('Tickets booked successfully! Check your email for confirmation.');
    closeBookingModal();
  }
}

// Filter movies based on search
function filterMovies(searchTerm) {
  const movieCards = document.querySelectorAll('.movie-card');
  
  movieCards.forEach(card => {
    const title = card.querySelector('.movie-title').textContent.toLowerCase();
    const genre = card.querySelector('.movie-genre').textContent.toLowerCase();
    
    if (title.includes(searchTerm.toLowerCase()) || genre.includes(searchTerm.toLowerCase())) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(0, 0, 0, 0.98)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.95)';
  }
});

// Add some loading animation
window.addEventListener('load', function() {
  document.body.classList.add('loaded');
});



