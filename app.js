// Package Data
const packages = [
    {
        id: 1,
        name: "Jaipur & Jodhpur Heritage",
        category: "Culture",
        price: 24500,
        duration: "5 Days",
        description: "Explore forts, palaces and the royal culture of Rajasthan.",
        image: "https://images.unsplash.com/photo-1599661046827-dacffb3f5c4c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Manali & Solang",
        category: "Mountains",
        price: 27800,
        duration: "6 Days",
        description: "Enjoy mountain views, valleys and peaceful surroundings.",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "South Goa Escape",
        category: "Coastal",
        price: 19500,
        duration: "4 Days",
        description: "Relax near beaches and explore beautiful coastal places.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Udaipur Royal Retreat",
        category: "Culture",
        price: 22000,
        duration: "4 Days",
        description: "Discover lakes, heritage buildings and local culture.",
        image: "https://images.unsplash.com/photo-1575995639176-4b5b6f4a5f8a?auto=format&fit=crop&w=800&q=80"
    }
];

// Booking Data
let bookings = [
    {
        ticketId: "SS-1041",
        guest: "Rohan Deshmukh",
        packageId: 1,
        date: "2026-12-15",
        travelers: 2,
        fare: 49000,
        status: "Confirmed"
    },
    {
        ticketId: "SS-1042",
        guest: "Meera Krishnan",
        packageId: 3,
        date: "2026-12-18",
        travelers: 3,
        fare: 58500,
        status: "Confirmed"
    },
    {
        ticketId: "SS-1043",
        guest: "Kabir Malhotra",
        packageId: 2,
        date: "2026-12-22",
        travelers: 2,
        fare: 55600,
        status: "Pending"
    }
];

let nextBookingNumber = 1044;
let currentCategory = "All";

// Elements
const packageGrid = document.getElementById("packageGrid");
const bookingTable = document.getElementById("bookingTable");
const bookingModal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");
const packageSelect = document.getElementById("packageSelect");
const travelDate = document.getElementById("travelDate");
const travelCount = document.getElementById("travelCount");
const guestName = document.getElementById("guestName");
const farePreview = document.getElementById("farePreview");
const searchInput = document.getElementById("searchInput");
const searchDate = document.getElementById("searchDate");
const searchTravelers = document.getElementById("searchTravelers");

// Format Price
function formatINR(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

// Safe Text
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Display Packages
function renderPackages(list = packages) {
    packageGrid.innerHTML = "";

    if (list.length === 0) {
        packageGrid.innerHTML = "<p>No packages found.</p>";
        return;
    }

    list.forEach(pkg => {
        packageGrid.innerHTML += `
            <div class="package-card">
                <img src="${pkg.image}" alt="${escapeHTML(pkg.name)}">

                <div class="package-info">
                    <span class="package-category">
                        ${escapeHTML(pkg.category)}
                    </span>

                    <h3>${escapeHTML(pkg.name)}</h3>

                    <p>${escapeHTML(pkg.description)}</p>

                    <p>${escapeHTML(pkg.duration)}</p>

                    <div class="package-bottom">
                        <span class="price">
                            ${formatINR(pkg.price)}
                        </span>

                        <button class="book-btn"
                            onclick="openModal(${pkg.id})">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Package Dropdown
function populateSelect() {
    packageSelect.innerHTML = "";

    packages.forEach(pkg => {
        packageSelect.innerHTML += `
            <option value="${pkg.id}">
                ${escapeHTML(pkg.name)}
            </option>
        `;
    });
}

// Dashboard Summary
function renderSummary() {
    document.getElementById("totalBookings").textContent =
        bookings.length;

    document.getElementById("confirmedBookings").textContent =
        bookings.filter(b => b.status === "Confirmed").length;

    const total = bookings.reduce((sum, b) => sum + b.fare, 0);

    document.getElementById("totalValue").textContent =
        formatINR(total);
}

// Booking Table
function renderBookings() {
    bookingTable.innerHTML = "";

    if (bookings.length === 0) {
        bookingTable.innerHTML = `
            <tr>
                <td colspan="8">No bookings available.</td>
            </tr>
        `;
        renderSummary();
        return;
    }

    bookings.forEach(b => {
        const pkg = packages.find(p => p.id === b.packageId);

        bookingTable.innerHTML += `
            <tr>
                <td>${escapeHTML(b.ticketId)}</td>

                <td>${escapeHTML(b.guest)}</td>

                <td>${escapeHTML(pkg ? pkg.name : "Unknown")}</td>

                <td>${escapeHTML(b.date)}</td>

                <td>${b.travelers}</td>

                <td>${formatINR(b.fare)}</td>

                <td>
                    <button class="status-btn
                        ${b.status === "Confirmed" ? "confirmed" : "pending"}"
                        onclick="toggleStatus('${b.ticketId}')">
                        ${escapeHTML(b.status)}
                    </button>
                </td>

                <td>
                    <button class="remove-btn"
                        onclick="removeBooking('${b.ticketId}')">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    renderSummary();
}

// Fare Calculation
function updateFarePreview() {
    const pkg = packages.find(
        p => p.id === Number(packageSelect.value)
    );

    const count = Number(travelCount.value);

    if (pkg) {
        farePreview.textContent =
            formatINR(pkg.price * count);
    }
}

// Open Booking Modal
function openModal(packageId, dateValue, travelerValue) {
    bookingModal.style.display = "flex";

    if (packageId) {
        packageSelect.value = packageId;
    }

    if (dateValue) {
        travelDate.value = dateValue;
    }

    if (travelerValue) {
        travelCount.value = travelerValue;
    }

    updateFarePreview();
}

// Close Booking Modal
function closeModal() {
    bookingModal.style.display = "none";
    bookingForm.reset();
    updateFarePreview();
}

// Change Booking Status
function toggleStatus(ticketId) {
    const booking = bookings.find(
        b => b.ticketId === ticketId
    );

    if (booking) {
        booking.status =
            booking.status === "Confirmed"
                ? "Pending"
                : "Confirmed";

        renderBookings();
    }
}

// Remove Booking
function removeBooking(ticketId) {
    const confirmRemove = confirm(
        "Are you sure you want to remove this booking?"
    );

    if (confirmRemove) {
        bookings = bookings.filter(
            b => b.ticketId !== ticketId
        );

        renderBookings();
    }
}

// Booking Form Submission
bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const selectedPackage = packages.find(
        p => p.id === Number(packageSelect.value)
    );

    if (!selectedPackage) {
        alert("Please select a package.");
        return;
    }

    const travelers = Number(travelCount.value);
    const totalFare = selectedPackage.price * travelers;

    const newBooking = {
        ticketId: "SS-" + nextBookingNumber++,
        guest: guestName.value.trim(),
        packageId: selectedPackage.id,
        date: travelDate.value,
        travelers: travelers,
        fare: totalFare,
        status: "Confirmed"
    };

    bookings.push(newBooking);

    renderBookings();
    closeModal();

    alert("Booking successful!");

    document.getElementById("bookings").scrollIntoView({
        behavior: "smooth"
    });
});

// Search Packages
function searchPackages() {
    const text = searchInput.value.toLowerCase().trim();

    const filtered = packages.filter(pkg => {
        const matchesText =
            pkg.name.toLowerCase().includes(text) ||
            pkg.category.toLowerCase().includes(text) ||
            pkg.description.toLowerCase().includes(text);

        const matchesCategory =
            currentCategory === "All" ||
            pkg.category === currentCategory;

        return matchesText && matchesCategory;
    });

    renderPackages(filtered);
}

// Search Button
document.getElementById("searchBtn").addEventListener("click", function () {
    searchPackages();

    const dateValue = searchDate.value;
    const travelerValue = searchTravelers.value;

    if (searchInput.value.trim() !== "") {
        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });
    }

    window.selectedSearchDate = dateValue;
    window.selectedSearchTravelers = travelerValue;
});

// Category Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category;

        searchPackages();
    });
});

// Modal Close Button
document.getElementById("closeModal").addEventListener("click", closeModal);

// Click Outside Modal
bookingModal.addEventListener("click", function (e) {
    if (e.target === bookingModal) {
        closeModal();
    }
});

// Fare Update Events
packageSelect.addEventListener("change", updateFarePreview);
travelCount.addEventListener("change", updateFarePreview);

// Initialize Project
populateSelect();
renderPackages();
renderBookings();
updateFarePreview();