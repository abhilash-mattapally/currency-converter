
const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies/";
const form = document.querySelector("form");
const btn = document.querySelector(".convert-btn");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");
const amount = document.querySelector(".amount input");
const msg = document.querySelector(".msg");
const swapBtn = document.querySelector(".swap-btn");
const dropdowns = document.querySelectorAll(".dropdown select");

for (const select of dropdowns) {
    for (const currCode in countryList) {
        const option = new Option(currCode, currCode);
        if (select.name === "from" && currCode === "USD") option.selected = true;
        if (select.name === "to" && currCode === "INR") option.selected = true;
        select.add(option);
    }
    select.addEventListener("change", () => updateFlag(select));
}

const updateFlag = (select) => {
    const countryCode = countryList[select.value];
    const img = select.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    img.alt = `${select.value} flag`;
};

const updateExchangeRate = async () => {
    const amtVal = Number(amount.value);
    if (!Number.isFinite(amtVal) || amtVal <= 0) {
        msg.textContent = "Please enter a valid amount.";
        amount.focus();
        return;
    }
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Converting...';
    try {
        const from = fromCurrency.value.toLowerCase();
        const to = toCurrency.value.toLowerCase();
        const response = await fetch(`${BASE_URL}${from}.json`);
        if (!response.ok) throw new Error("Failed to fetch exchange rates");
        const data = await response.json();
        const rate = data[from]?.[to];
        if (typeof rate !== "number") throw new Error("Exchange rate unavailable");
        const result = amtVal * rate;
        const formattedResult = new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 4
        }).format(result);
        msg.textContent = `${amtVal.toLocaleString("en-US")} ${from.toUpperCase()} = ${formattedResult} ${to.toUpperCase()}`;
    } catch (error) {
        msg.textContent = "Unable to get exchange rate. Please try again.";
        console.error(error);
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<span>Get Exchange Rate</span><i class="fa-solid fa-arrow-right"></i>';
    }
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateExchangeRate();
});

swapBtn.addEventListener("click", () => {
    [fromCurrency.value, toCurrency.value] = [toCurrency.value, fromCurrency.value];
    updateFlag(fromCurrency);
    updateFlag(toCurrency);
});
