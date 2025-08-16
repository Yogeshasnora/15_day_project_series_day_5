const $ = sel => document.querySelector(sel);
const fromSel = $('#ccy-from');
const toSel   = $('#ccy-to');
const flagFrom = $('#flag-from');
const flagTo   = $('#flag-to');
const amountIn = $('#amount');
const resultEl = $('#result');
const rateText = $('#rate-text');
const updatedAt = $('#updated-at');

const CURRENCIES = [
  ["USD","US Dollar","us"], ["EUR","Euro","eu"], ["INR","Indian Rupee","in"],
  ["GBP","British Pound","gb"], ["JPY","Japanese Yen","jp"], ["AUD","Australian Dollar","au"],
  ["CAD","Canadian Dollar","ca"], ["CHF","Swiss Franc","ch"], ["CNY","Chinese Yuan","cn"],
  ["HKD","Hong Kong Dollar","hk"], ["SGD","Singapore Dollar","sg"], ["NZD","New Zealand Dollar","nz"],
  ["SEK","Swedish Krona","se"], ["NOK","Norwegian Krone","no"], ["DKK","Danish Krone","dk"],
  ["ZAR","South African Rand","za"], ["AED","UAE Dirham","ae"], ["SAR","Saudi Riyal","sa"],
  ["KRW","South Korean Won","kr"], ["THB","Thai Baht","th"], ["IDR","Indonesian Rupiah","id"],
  ["MYR","Malaysian Ringgit","my"], ["PHP","Philippine Peso","ph"], ["TWD","New Taiwan Dollar","tw"],
  ["BRL","Brazilian Real","br"], ["MXN","Mexican Peso","mx"], ["TRY","Turkish Lira","tr"],
  ["PLN","Polish Zloty","pl"], ["RUB","Russian Ruble","ru"], ["ILS","Israeli New Shekel","il"]
];

const RATES = {
  "USD": 1, "EUR": 0.91, "INR": 83.1, "GBP": 0.78, "JPY": 145.3, "AUD": 1.52,
  "CAD": 1.36, "CHF": 0.88, "CNY": 7.23, "HKD": 7.83, "SGD": 1.34, "NZD": 1.67,
  "SEK": 10.55, "NOK": 10.45, "DKK": 6.80, "ZAR": 18.9, "AED": 3.67, "SAR": 3.75,
  "KRW": 1330, "THB": 35.7, "IDR": 15500, "MYR": 4.65, "PHP": 56.7, "TWD": 31.6,
  "BRL": 4.9, "MXN": 16.9, "TRY": 27.1, "PLN": 4.05, "RUB": 95.2, "ILS": 3.72
};


function populateSelects(){
  const opts = CURRENCIES.map(([code, label]) => `<option value="${code}">${code} — ${label}</option>`).join('');
  fromSel.innerHTML = opts;
  toSel.innerHTML = opts;
  fromSel.value = 'USD';
  toSel.value = 'INR';
  updateFlags();
}

function flagUrl(code){
  const entry = CURRENCIES.find(c=>c[0]===code);
  const cc = entry ? entry[2] : code.slice(0,2).toLowerCase();
  return `https://flagcdn.com/48x36/${cc}.png`;
}
function updateFlags(){
  flagFrom.style.backgroundImage = `url(${flagUrl(fromSel.value)})`;
  flagTo.style.backgroundImage = `url(${flagUrl(toSel.value)})`;
}

   /*Manual Conversion*/

function convertAndUpdate(){
  const from = fromSel.value;
  const to = toSel.value;
  const amount = parseFloat(amountIn.value);

  if (isNaN(amount) || amount <= 0) {
    resultEl.innerText = "Enter valid amount";
    return;
  }

  if (!(from in RATES) || !(to in RATES)) {
    resultEl.innerText = "Rate not available";
    return;
  }

  // first we convert to usd
  const usdValue = amount / RATES[from];
  const converted = usdValue * RATES[to];

  resultEl.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
  rateText.innerText = `1 ${from} = ${(RATES[to]/RATES[from]).toFixed(4)} ${to}`;
  updatedAt.innerText = "Rates are approx (manual data)";
}

//    Events
fromSel.addEventListener('change', ()=>{ updateFlags(); convertAndUpdate(); });
toSel.addEventListener('change',   ()=>{ updateFlags(); convertAndUpdate(); });
amountIn.addEventListener('input', convertAndUpdate);

$('#swapBtn').addEventListener('click', ()=>{
  const a = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value = a;
  updateFlags();
  convertAndUpdate();
});
populateSelects();
convertAndUpdate();