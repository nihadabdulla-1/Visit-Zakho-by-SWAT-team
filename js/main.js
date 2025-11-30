const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const backToTop = document.getElementById("backToTop");
const statNumbers = document.querySelectorAll(".stat-number");

if (navToggle) {
    navToggle.addEventListener("click", function () {
        body.classList.toggle("nav-open");
    });
}

document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = 70;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: top,
                behavior: "smooth"
            });
            body.classList.remove("nav-open");
        }
    });
});

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function animateStats() {
    statNumbers.forEach(function (element) {
        const update = function () {
            const target = parseInt(element.getAttribute("data-target"), 10);
            const current = parseInt(element.innerText, 10);
            const increment = Math.max(1, Math.floor(target / 80));
            if (current < target) {
                element.innerText = current + increment;
                requestAnimationFrame(update);
            } else {
                element.innerText = target;
            }
        };
        update();
    });
}

let statsStarted = false;
window.addEventListener("scroll", function () {
    if (statsStarted || statNumbers.length === 0) {
        return;
    }
    const first = statNumbers[0];
    const rect = first.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
        statsStarted = true;
        animateStats();
    }
});

document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const filter = this.getAttribute("data-filter");
        const cards = this.closest("section").querySelectorAll(".cards-grid .card");
        document.querySelectorAll(".filter-btn").forEach(function (b) {
            if (b.closest("section") === btn.closest("section")) {
                b.classList.remove("active");
            }
        });
        this.classList.add("active");
        cards.forEach(function (card) {
            if (filter === "all") {
                card.style.display = "";
            } else {
                const category = card.getAttribute("data-category");
                if (category && category.includes(filter)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            }
        });
    });
});

const dynamicTipHome = document.getElementById("dynamicTipHome");
if (dynamicTipHome) {
    const hour = new Date().getHours();
    let message;
    if (hour < 11) {
        message = "Morning is a great time to walk by the Khabur River when the weather is cooler.";
    } else if (hour < 17) {
        message = "Afternoons are perfect for exploring Delal Bridge and nearby cafés.";
    } else {
        message = "In the evening, the bazaar and tea houses become busy and full of life.";
    }
    dynamicTipHome.textContent = message;
}

const homeContactForm = document.getElementById("homeContactForm");
const homeFormSuccess = document.getElementById("homeFormSuccess");
if (homeContactForm && homeFormSuccess) {
    homeContactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        homeFormSuccess.textContent = "Thank you! Your question about Zakho has been recorded.";
        homeContactForm.reset();
        setTimeout(function () {
            homeFormSuccess.textContent = "";
        }, 4000);
    });
}

const hotelForm = document.getElementById("hotelForm");
const hotelFormSuccess = document.getElementById("hotelFormSuccess");
if (hotelForm && hotelFormSuccess) {
    hotelForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const nights = document.getElementById("hotel-nights");
        const value = parseInt(nights.value, 10);
        if (isNaN(value) || value < 1) {
            hotelFormSuccess.textContent = "Please enter a valid number of nights.";
            return;
        }
        hotelFormSuccess.textContent = "Request saved for " + value + " night(s) in Zakho. This is a demo only.";
        hotelForm.reset();
        setTimeout(function () {
            hotelFormSuccess.textContent = "";
        }, 4000);
    });
}

const foodPlanForm = document.getElementById("foodPlanForm");
const foodPlanResult = document.getElementById("foodPlanResult");
if (foodPlanForm && foodPlanResult) {
    foodPlanForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const days = parseInt(document.getElementById("food-days").value, 10);
        const meals = parseInt(document.getElementById("food-meals").value, 10);
        if (isNaN(days) || isNaN(meals) || days < 1 || meals < 1) {
            foodPlanResult.textContent = "Please enter valid numbers.";
            return;
        }
        const total = days * meals;
        foodPlanResult.textContent = "You will enjoy around " + total + " meals in Zakho. Try different places each day!";
    });
}

const bargainForm = document.getElementById("bargainForm");
const bargainResult = document.getElementById("bargainResult");
if (bargainForm && bargainResult) {
    bargainForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const price = parseFloat(document.getElementById("bargain-price").value);
        const discount = parseFloat(document.getElementById("bargain-discount").value);
        if (isNaN(price) || isNaN(discount) || price < 0 || discount < 0 || discount > 100) {
            bargainResult.textContent = "Please enter a valid price and discount.";
            return;
        }
        const newPrice = Math.round(price * (1 - discount / 100));
        bargainResult.textContent = "After a " + discount + "% discount, the new price is about " + newPrice + " IQD.";
    });
}
