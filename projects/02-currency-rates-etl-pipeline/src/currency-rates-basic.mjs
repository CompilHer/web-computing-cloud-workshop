// Initial Lambda prototype: Extract live exchange rates and transform to INR values

const API_URL = "https://open.er-api.com/v6/latest/INR";
const TARGET_CURRENCIES = ["USD", "GBP", "SGD", "AED", "JPY"];

export const handler = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`Exchange Rate API returned HTTP ${response.status}`); }  const data = await response.json(); console.log("Fetched exchange rates successfully.");  const result = TARGET_CURRENCIES.map((currency) => { const inrRate = 1 / data.rates[currency]; return { currency, rate: `INR ${inrRate.toFixed(2)}`
        };
    });

    return result;
};