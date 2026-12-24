const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const pricingCards = document.querySelectorAll(".pricing-card");

const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");

const closeModal = document.getElementById("closeModal");
const successClose = document.getElementById("successClose");

const checkoutForm = document.getElementById("checkoutForm");

let billingCycle = "monthly";
let selectedPlanData = {};

function updatePricing(cycle) {

    billingCycle = cycle;

    pricingCards.forEach(card => {

        const priceElement = card.querySelector(".price-value");
        const periodElement = card.querySelector(".billing-period");

        if (cycle === "monthly") {

            priceElement.textContent =
                Number(priceElement.dataset.monthly).toLocaleString("en-IN");

            periodElement.textContent = "per month";

        } else {

            priceElement.textContent =
                Number(priceElement.dataset.yearly).toLocaleString("en-IN");

            periodElement.textContent = "per year";

        }

    });

    monthlyBtn.classList.toggle("active", cycle === "monthly");
    yearlyBtn.classList.toggle("active", cycle === "yearly");

}

monthlyBtn.addEventListener("click", function() {
    updatePricing("monthly");
});

yearlyBtn.addEventListener("click", function() {
    updatePricing("yearly");
});

document.querySelectorAll(".get-started").forEach(button => {

    button.addEventListener("click", function() {

        const card = this.closest(".pricing-card");

        const planName = card.querySelector("h2").textContent.trim();

        const price = card.querySelector(".price-value").textContent;

        const period = card.querySelector(".billing-period").textContent;

        selectedPlanData = {
            name: planName,
            price: price,
            period: period
        };

        document.getElementById("selectedPlan").textContent =
            planName;

        document.getElementById("selectedPrice").textContent =
            "₹" + price;

        document.getElementById("selectedPeriod").textContent =
            period;

        checkoutModal.style.display = "flex";

    });

});

closeModal.addEventListener("click", function() {
    checkoutModal.style.display = "none";
});

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {
        checkoutModal.style.display = "none";
    }

});

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        return;
    }

    document.getElementById("successText").textContent =
        "Thank you, " + name +
        "! Your " + selectedPlanData.name +
        " plan has been selected successfully at ₹" +
        selectedPlanData.price + " " +
        selectedPlanData.period + ". Confirmation details are shown for " +
        email + ".";

    checkoutModal.style.display = "none";

    successModal.style.display = "flex";

    checkoutForm.reset();

});

successClose.addEventListener("click", function() {

    successModal.style.display = "none";

});

successModal.addEventListener("click", function(event) {

    if (event.target === successModal) {
        successModal.style.display = "none";
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        checkoutModal.style.display = "none";

        successModal.style.display = "none";

    }

});

updatePricing("monthly");