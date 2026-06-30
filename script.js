// Mock Destination Data Matrix
const destinations = [
    { id: 1, name: "Maldives", category: "beach", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", cost: 250, weather: 31, condition: "Sunny" },
    { id: 2, name: "Swiss Alps", category: "mountain", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80", cost: 180, weather: 14, condition: "Breezy" },
    { id: 3, name: "Kyoto, Japan", category: "city", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", cost: 150, weather: 22, condition: "Clear" },
    { id: 4, name: "Bora Bora", category: "beach", img: "https://images.unsplash.com/photo-1532408840957-031d8034aeef?auto=format&fit=crop&w=600&q=80", cost: 280, weather: 29, condition: "Humid" },
    { id: 5, name: "Rocky Mountains", category: "mountain", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", cost: 110, weather: 18, condition: "Cloudy" },
    { id: 6, name: "Paris, France", category: "city", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80", cost: 190, weather: 20, condition: "Rainy" }
];

// Mock External HTML File Stream payload for Quotes Slider
const externalQuotesHTML = `
    <div class="carousel-item active">
        <p class="quote-text">"The journey of a thousand miles begins with a single step."</p>
        <footer class="blockquote-footer text-white-50 mt-2">Lao Tzu</footer>
    </div>
    <div class="carousel-item">
        <p class="quote-text">"The world is a book and those who do not travel read only one page."</p>
        <footer class="blockquote-footer text-white-50 mt-2">Saint Augustine</footer>
    </div>
    <div class="carousel-item">
        <p class="quote-text">"Travel makes one modest. You see what a tiny place you occupy in the world."</p>
        <footer class="blockquote-footer text-white-50 mt-2">Gustave Flaubert</footer>
    </div>
    <div class="carousel-item">
        <p class="quote-text">"An investment in travel is an investment in yourself."</p>
        <footer class="blockquote-footer text-white-50 mt-2">Matthew Karsten</footer>
    </div>
    <div class="carousel-item">
        <p class="quote-text">"Not all those who wander are lost."</p>
        <footer class="blockquote-footer text-white-50 mt-2">J.R.R. Tolkien</footer>
    </div>
`;

let baseDailyCost = 120; 

document.addEventListener("DOMContentLoaded", () => {
    renderDestinations(destinations);
    
    // Inject Simulated External HTML Quote Engine Structure 
    document.getElementById('quotesContainer').innerHTML = externalQuotesHTML;

    // Cost Calculator Interactivity Event Listeners
    const slider = document.getElementById('tripDays');
    const accSelect = document.getElementById('accType');
    
    slider.addEventListener('input', (e) => {
        document.getElementById('daysVal').innerText = e.target.value;
        calculateTotalCost();
    });
    accSelect.addEventListener('change', () => {
        calculateTotalCost();
    });

    // Form Submissions Event Handler
    document.getElementById('inquiryForm').addEventListener('submit', handleFormSubmit);
});

// Render Destination Cards Dynamic Handler
function renderDestinations(data) {
    const grid = document.getElementById('destinationGrid');
    grid.innerHTML = data.map(dest => `
        <div class="col-md-6 col-lg-4 animate-card">
            <div class="card h-100 border-0 shadow-sm destination-card rounded-4">
                <div class="card-img-wrapper">
                    <img src="${dest.img}" alt="${dest.name}">
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold mb-1">${dest.name}</h5>
                    <p class="text-muted text-capitalize mb-3"><i class="fa-solid fa-tags me-1"></i>${dest.category}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="fw-bold text-primary">$${dest.cost}/day base</span>
                        <button class="btn btn-outline-primary btn-sm rounded-pill px-3" onclick="selectDestination('${dest.name}', ${dest.cost}, ${dest.weather}, '${dest.condition}')">Explore</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Complex Filtering Engine Matrix
function filterDestinations() {
    const searchVal = document.getElementById('destSearch').value.toLowerCase();
    const filterVal = document.getElementById('categoryFilter').value;

    const filtered = destinations.filter(dest => {
        const matchesSearch = dest.name.toLowerCase().includes(searchVal);
        const matchesCategory = filterVal === 'all' || dest.category === filterVal;
        return matchesSearch && matchesCategory;
    });

    renderDestinations(filtered);
}

// User Card Interactivity Select Function
function selectDestination(name, cost, weather, condition) {
    // Inject to Inquiry Form Element
    document.getElementById('formDest').value = name;
    document.getElementById('formDest').classList.remove('is-invalid');

    // Trigger Weather Interface Module
    document.getElementById('weatherCity').innerText = name;
    document.getElementById('weatherDesc').innerText = condition;
    document.getElementById('weatherTemp').innerText = `${weather}°C`;

    // Reset base tracking systems for calculator
    baseDailyCost = cost;
    calculateTotalCost();
}

// Cost Calculator Logic 
function calculateTotalCost() {
    const days = parseInt(document.getElementById('tripDays').value);
    const accCost = parseInt(document.getElementById('accType').value);
    const overallTotal = (baseDailyCost + accCost) * days;
    document.getElementById('totalCost').innerText = `$${overallTotal}`;
}

// Form Field Validation Engine
function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = document.getElementById('formName');
    const email = document.getElementById('formEmail');
    const dest = document.getElementById('formDest');
    const date = document.getElementById('formDate');
    
    let isValid = true;

    // Reset styles
    [name, email, dest, date].forEach(el => el.classList.remove('is-invalid', 'is-valid'));

    // Name Validation
    if (name.value.trim().length < 3) {
        name.classList.add('is-invalid');
        isValid = false;
    } else { name.classList.add('is-valid'); }

    // Email Validation Regular Expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.classList.add('is-invalid');
        isValid = false;
    } else { email.classList.add('is-valid'); }

    // Chosen Destination Verification
    if (!dest.value) {
        dest.classList.add('is-invalid');
        isValid = false;
    } else { dest.classList.add('is-valid'); }

    // Future Travel Date Logic Validation
    const selectedDate = new Date(date.value);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (!date.value || selectedDate < today) {
        date.classList.add('is-invalid');
        isValid = false;
    } else { date.classList.add('is-valid'); }

    if (isValid) {
        document.getElementById('formSuccess').classList.remove('d-none');
        form.reset();
        [name, email, dest, date].forEach(el => el.classList.remove('is-valid'));
        setTimeout(() => {
            document.getElementById('formSuccess').classList.add('d-none');
        }, 5000);
    }
}