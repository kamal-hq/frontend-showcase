const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// Built-in fallback USD-indexed rates so the converter works offline too
const USD_FALLBACK_RATES = {
  usd: 1, eur: 0.92, gbp: 0.79, inr: 84.5, pkr: 278.5, aed: 3.67,
  sar: 3.75, cad: 1.4, aud: 1.54, jpy: 151.2, cny: 7.24, chf: 0.88,
  sgd: 1.34, nzd: 1.69, myr: 4.46, bdt: 119.5, try: 34.6, brl: 6.02,
  mxn: 20.3, zar: 18.1, krw: 1412, thb: 34.4, idr: 15850, ngn: 1650,
};

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate();
  });
}

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = Number(amount.value);
  if (!amtVal || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const fromKey = fromCurr.value.toLowerCase();
  const toKey = toCurr.value.toLowerCase();

  try {
    const response = await fetch(`${BASE_URL}/${fromKey}.json`);
    if (!response.ok) throw new Error("API unavailable");
    const data = await response.json();
    const rate = data?.[fromKey]?.[toKey];
    if (typeof rate !== "number") throw new Error("Missing pair");
    const finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch {
    const fromUsd = USD_FALLBACK_RATES[fromKey] || 1;
    const toUsd = USD_FALLBACK_RATES[toKey] || 1;
    const rate = toUsd / fromUsd;
    const finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value} (offline est.)`;
  }
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});
