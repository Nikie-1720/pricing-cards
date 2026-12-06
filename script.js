const billingToggle = document.getElementById("billingToggle");
const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");
const prices = document.querySelectorAll(".price");
const proBillingNote = document.getElementById("proBillingNote");
const businessBillingNote = document.getElementById("businessBillingNote");
const toast = document.getElementById("toast");

let yearly = false;

function updatePricing() {
  yearly = !yearly;
  billingToggle.setAttribute("aria-pressed", String(yearly));
  billingToggle.setAttribute(
    "aria-label",
    yearly ? "Switch to monthly billing" : "Switch to yearly billing"
  );

  monthlyLabel.classList.toggle("active", !yearly);
  yearlyLabel.classList.toggle("active", yearly);

  prices.forEach((price) => {
    const amount = yearly ? price.dataset.yearly : price.dataset.monthly;
    price.textContent = Number(amount).toLocaleString("en-IN");
  });

  const note = yearly ? "Billed annually" : "Billed monthly";
  proBillingNote.textContent = note;
  businessBillingNote.textContent = note;
}

billingToggle.addEventListener("click", updatePricing);

document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const plan = button.dataset.plan;
    toast.textContent = `${plan} plan selected. Connect this button to your signup or checkout page.`;
    toast.classList.add("show");
    window.clearTimeout(toast.hideTimer);
    toast.hideTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  });
});
