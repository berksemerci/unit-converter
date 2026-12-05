Object.assign(units, {
    pressure: ['Basınç', 'Pressure', { Pa: 1, kPa: 1e3, MPa: 1e6, bar: 1e5, mbar: 100, atm: 101325, psi: 6894.757293168, Torr: 101325 / 760 }, 'bar', 'psi'],
    power: ['Güç', 'Power', { W: 1, kW: 1e3, MW: 1e6, 'hp (US)': 745.699871582, PS: 735.49875 }, 'kW', 'hp (US)'],
    torque: ['Tork', 'Torque', { 'N·m': 1, 'kN·m': 1e3, 'lbf·ft': 1.3558179483314, 'lbf·in': 0.1129848290276 }, 'N·m', 'lbf·ft'],
    frequency: ['Frekans', 'Frequency', { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9, rpm: 1 / 60 }, 'MHz', 'Hz'],
    angle: ['Açı', 'Angle', { '°': Math.PI / 180, rad: 1, grad: Math.PI / 200, turn: 2 * Math.PI }, '°', 'rad'],
    density: ['Yoğunluk', 'Density', { 'kg/m³': 1, 'g/cm³': 1e3, 'g/mL': 1e3, 'kg/L': 1e3, 'lb/ft³': 16.01846337396 }, 'g/cm³', 'kg/m³'],
    pixelDensity: ['Piksel yoğunluğu', 'Pixel density', { ppi: 1, 'px/cm': 2.54 }, 'ppi', 'px/cm']
});

const ingredientWeights = { flour: 120, sugar: 198, brownSugar: 213, butter: 227, oats: 89 };
const cityOptions = {
    'Europe/Istanbul': ['İstanbul', 'Istanbul'], 'Europe/London': ['Londra', 'London'],
    'Europe/Paris': ['Paris', 'Paris'], 'Europe/Berlin': ['Berlin', 'Berlin'],
    'America/New_York': ['New York', 'New York'], 'America/Los_Angeles': ['Los Angeles', 'Los Angeles'],
    'America/Sao_Paulo': ['São Paulo', 'São Paulo'], 'Asia/Dubai': ['Dubai', 'Dubai'],
    'Asia/Kolkata': ['Yeni Delhi', 'New Delhi'], 'Asia/Singapore': ['Singapur', 'Singapore'],
    'Asia/Tokyo': ['Tokyo', 'Tokyo'], 'Australia/Sydney': ['Sidney', 'Sydney'], UTC: ['UTC', 'UTC']
};
const baseOptions = { 2: ['2 (ikili)', '2 (binary)'], 8: ['8 (sekizlik)', '8 (octal)'], 10: ['10 (ondalık)', '10 (decimal)'], 16: ['16 (onaltılık)', '16 (hexadecimal)'], 36: ['36', '36'] };

Object.assign(calculatorFields, {
    taxPrice: ['Tutar', 'Amount', 1000, 0], taxRate: ['KDV oranı (%)', 'VAT rate (%)', 0, 0],
    taxDirection: ['Girilen tutar', 'Amount entered', 'net', { net: ['KDV hariç', 'Excluding VAT'], gross: ['KDV dâhil', 'Including VAT'] }],
    itemPriceA: ['Paket A fiyatı', 'Pack A price', 90, 0], itemSizeA: ['Paket A miktarı (g veya mL)', 'Pack A size (g or mL)', 500, 0, true],
    itemPriceB: ['Paket B fiyatı', 'Pack B price', 135, 0], itemSizeB: ['Paket B miktarı (g veya mL)', 'Pack B size (g or mL)', 800, 0, true],
    quantityKind: ['Miktar türü', 'Quantity type', 'kg', { kg: ['Ağırlık · g', 'Weight · g'], L: ['Hacim · mL', 'Volume · mL'] }],
    cashPrice: ['Peşin fiyat', 'Cash price', 12000, 0], installmentA: ['Plan A taksit tutarı', 'Plan A installment amount', 2200, 0],
    installmentB: ['Plan B taksit tutarı', 'Plan B installment amount', 1150, 0], monthsA: ['Plan A vadesi (ay)', 'Plan A term (months)', 6, 1, false, 600, true],
    monthsB: ['Plan B vadesi (ay)', 'Plan B term (months)', 12, 1, false, 600, true],
    upfrontA: ['Plan A peşinat ve masrafları', 'Plan A down payment and fees', 0, 0], upfrontB: ['Plan B peşinat ve masrafları', 'Plan B down payment and fees', 0, 0],
    investment: ['Başlangıç tutarı', 'Starting amount', 10000, 0], annualReturn: ['Yıllık nominal getiri (%)', 'Nominal annual return (%)', 5, -100, true],
    investmentYears: ['Süre (yıl)', 'Term (years)', 5, 1, false, 100, true], compounds: ['Yılda bileşikleşme sayısı', 'Compounds per year', 12, 1, false, 365, true],
    principal: ['Kredi anaparası', 'Loan principal', 100000, 0, true], annualInterest: ['Yıllık nominal faiz (%)', 'Nominal annual interest (%)', 12, 0],
    term: ['Vade (ay)', 'Term (months)', 24, 1, false, 600, true], termA: ['Vade A (ay)', 'Term A (months)', 12, 1, false, 600, true],
    termB: ['Vade B (ay)', 'Term B (months)', 24, 1, false, 600, true], termC: ['Vade C (ay)', 'Term C (months)', 36, 1, false, 600, true],
    areaM2: ['Kaplanacak alan (m²)', 'Area to cover (m²)', 20, 0, true], openings: ['Kapı ve pencere alanı (m²)', 'Door and window area (m²)', 0, 0],
    coverage: ['Boya verimi (m²/L, kat başına)', 'Paint coverage (m²/L per coat)', 10, 0, true], coats: ['Kat sayısı', 'Number of coats', 2, 1, false, 20, true],
    waste: ['Fire payı (%)', 'Waste allowance (%)', 10, 0, false, 100], containerLiters: ['Kutu hacmi (L)', 'Can size (L)', 2.5, 0, true],
    pieceWidth: ['Parça genişliği (cm)', 'Piece width (cm)', 60, 0, true], pieceLength: ['Parça uzunluğu (cm)', 'Piece length (cm)', 60, 0, true],
    piecesBox: ['Kutudaki parça sayısı', 'Pieces per box', 4, 1, false, undefined, true], dailyHours: ['Günlük kullanım (saat)', 'Daily use (hours)', 4, 0, false, 24],
    usageDays: ['Kullanım günü', 'Days of use', 30, 1, false, 31, true], dutyCycle: ['Aktif çalışma oranı (%)', 'Active running time (%)', 70, 0, false, 100],
    wattsA: ['Cihaz A gücü (W)', 'Device A power (W)', 1500, 0], wattsB: ['Cihaz B gücü (W)', 'Device B power (W)', 900, 0], wattsC: ['Cihaz C gücü (W)', 'Device C power (W)', 2000, 0],
    annualKm: ['Yıllık mesafe (km)', 'Annual distance (km)', 15000, 0], consumptionA: ['Araç A (L/100 km)', 'Vehicle A (L/100 km)', 6, 0],
    consumptionB: ['Araç B (L/100 km)', 'Vehicle B (L/100 km)', 8, 0], battery: ['Kullanılabilir batarya (kWh)', 'Usable battery capacity (kWh)', 60, 0, true],
    chargeFrom: ['Başlangıç şarjı (%)', 'Starting charge (%)', 20, 0, false, 100], chargeTo: ['Hedef şarj (%)', 'Target charge (%)', 80, 0, false, 100],
    chargePower: ['Şebekeden çekilen ortalama güç (kW)', 'Average power drawn from grid (kW)', 11, 0, true],
    chargeEfficiency: ['Şarj verimi (%)', 'Charging efficiency (%)', 90, 0, true, 100], tripSpeed: ['Ortalama hız (km/sa)', 'Average speed (km/h)', 90, 0, true],
    restMinutes: ['Mola süresi (dakika)', 'Break time (minutes)', 15, 0], recipeAmount: ['Malzeme miktarı', 'Ingredient amount', 250, 0],
    recipeServings: ['Tarifteki porsiyon', 'Original servings', 4, 0, true], targetServings: ['Hedef porsiyon', 'Target servings', 6, 0, true],
    ovenTemperature: ['Fırın sıcaklığı', 'Oven temperature', 180, 0], temperatureFrom: ['Girilen birim', 'Input unit', '°C', { '°C': ['Celsius', 'Celsius'], '°F': ['Fahrenheit', 'Fahrenheit'] }],
    ingredient: ['Malzeme', 'Ingredient', 'flour', { flour: ['Çok amaçlı un', 'All-purpose flour'], sugar: ['Toz şeker', 'Granulated sugar'], brownSugar: ['Bastırılmış esmer şeker', 'Packed brown sugar'], butter: ['Tereyağı', 'Butter'], oats: ['Yulaf ezmesi', 'Rolled oats'] }],
    ingredientAmount: ['Miktar', 'Amount', 1, 0], ingredientFrom: ['Girilen ölçü', 'Input measure', 'cup', { cup: ['ABD ölçü bardağı', 'US cup'], g: ['Gram', 'Grams'] }],
    dateDelta: ['Eklenecek gün (çıkarmak için negatif)', 'Days to add (negative to subtract)', 7, -365000, false, 365000, true],
    dayMode: ['Gün türü', 'Day type', 'calendar', { calendar: ['Takvim günü', 'Calendar days'], working: ['Hafta içi', 'Weekdays'] }],
    instant: ['Baz alınan tarih ve saat (UTC)', 'Reference date and time (UTC)', () => new Date().toISOString().slice(0, 16), 'datetime-local'],
    cityFrom: ['Birinci şehir', 'First city', 'Europe/Istanbul', cityOptions], cityTo: ['İkinci şehir', 'Second city', 'America/New_York', cityOptions],
    pixels: ['Piksel sayısı', 'Pixel count', 3000, 1, false, undefined, true], pixelHeight: ['Dikey piksel sayısı', 'Vertical pixel count', 2000, 1, false, undefined, true],
    ppi: ['Baskı yoğunluğu (ppi)', 'Print density (ppi)', 300, 0, true], diagonal: ['Ekran köşegeni (inç)', 'Screen diagonal (inches)', 27, 0, true],
    ratioA: ['A değeri', 'Value A', 3], ratioB: ['A’ya karşılık gelen B', 'B corresponding to A', 5], ratioC: ['Yeni A değeri', 'New value A', 12],
    resultPercent: ['Yüzde sonrası tutar', 'Amount after percentage change', 800, 0], deltaPercent: ['Uygulanan yüzde (%)', 'Applied percentage (%)', -20, -100, true],
    weightedValues: ['Değer; ağırlık (satır başına bir çift)', 'Value; weight (one pair per line)', '70; 2\n90; 3\n85; 1', 'multiline'],
    radixValue: ['Dönüştürülecek tam sayı', 'Integer to convert', 'FF', 'string'], radixFrom: ['Kaynak taban', 'From base', '16', baseOptions], radixTo: ['Hedef taban', 'To base', '10', baseOptions]
});

const dayMs = 86400000;

function weekdaysBetween(start, end) {
    const first = Math.min(start, end);
    const days = Math.round(Math.abs(end - start) / dayMs);
    let count = Math.floor(days / 7) * 5;
    const weekday = new Date(first).getUTCDay();
    for (let day = 0; day < days % 7; day++) {
        const current = (weekday + day) % 7;
        if (current > 0 && current < 6) count++;
    }
    return count;
}

function shiftDate(date, days, mode) {
    if (mode === 'calendar' || days === 0) return date + days * dayMs;
    const direction = Math.sign(days);
    let remaining = Math.abs(days);
    while (remaining > 0) {
        date += direction * dayMs;
        const weekday = new Date(date).getUTCDay();
        if (weekday > 0 && weekday < 6) remaining--;
        if (weekday === 1 || weekday === 5) {
            const weeks = Math.floor(remaining / 5);
            date += weeks * 7 * direction * dayMs;
            remaining -= weeks * 5;
        }
    }
    return date;
}

function loanTotals(principal, annualInterest, months) {
    const rate = annualInterest / 1200;
    const payment = rate === 0 ? principal / months : principal * rate / -Math.expm1(-months * Math.log1p(rate));
    return { rate, payment, total: payment * months };
}

function zoneOffset(instant, zone) {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' }).formatToParts(instant);
    const offset = parts.find(part => part.type === 'timeZoneName').value;
    const match = /^GMT([+-])(\d{2}):(\d{2})$/.exec(offset);
    return match ? (Number(match[2]) * 60 + Number(match[3])) * (match[1] === '-' ? -1 : 1) : 0;
}

function changeRadix(value, base, target) {
    const digits = value.replace(/^[+-]/, '').toLowerCase();
    if (!/^[0-9a-z]{1,512}$/.test(digits)) return null;
    const radix = BigInt(base);
    let total = 0n;
    for (const digit of digits) {
        const number = parseInt(digit, 36);
        if (number >= Number(base)) return null;
        total = total * radix + BigInt(number);
    }
    return (value.startsWith('-') ? -total : total).toString(Number(target)).toUpperCase();
}

const resultTable = (headers, rows) => ({ table: { headers, rows } });

Object.assign(calculators, {
    vat: { title: ['KDV dâhil ve hariç', 'VAT inclusive and exclusive'], group: 'finance', fields: ['taxPrice', 'taxRate', 'taxDirection'], run: ([amount, rate, direction], { money, message }) => {
        const multiplier = 1 + rate / 100;
        const net = direction === 'net' ? amount : amount / multiplier;
        const gross = direction === 'gross' ? amount : amount * multiplier;
        return [message(direction === 'net' ? 'grossPrice' : 'netPrice', money(direction === 'net' ? gross : net)), message('vatAmount', money(gross - net))];
    } },
    unitPrice: { title: ['Birim fiyat karşılaştırması', 'Unit price comparison'], group: 'finance', fields: ['itemPriceA', 'itemSizeA', 'itemPriceB', 'itemSizeB', 'quantityKind'], run: ([priceA, sizeA, priceB, sizeB, unit], { money, message }) => {
        const a = priceA / sizeA * 1000;
        const b = priceB / sizeB * 1000;
        return [message('unitPriceResult', money(Math.min(a, b)), unit), '', resultTable([message('option'), message('unitPriceColumn'), message('differenceColumn')], [a, b].map((price, i) => ['AB'[i], `${money(price)} / ${unit}`, money(price - Math.min(a, b))]))];
    } },
    installmentCompare: { title: ['Taksit karşılaştırması', 'Installment comparison'], group: 'finance', fields: ['cashPrice', 'installmentA', 'monthsA', 'upfrontA', 'installmentB', 'monthsB', 'upfrontB'], run: ([cash, a, am, au, b, bm, bu], { money, message }) => {
        const totals = [a * am + au, b * bm + bu];
        const rows = totals.map((total, i) => ['AB'[i], money(total), money(total - cash)]);
        return [message('lowestTotal', money(Math.min(...totals))), message('cashPriceDetail', money(cash)), resultTable([message('option'), message('totalColumn'), message('cashDifferenceColumn')], rows)];
    } },
    compound: { title: ['Bileşik getiri', 'Compound return'], group: 'finance', fields: ['investment', 'annualReturn', 'investmentYears', 'compounds'], run: ([principal, annual, years, periods], { money, message }) => {
        const total = principal * Math.exp(Math.log1p(annual / 100 / periods) * years * periods);
        return [money(total), `${message('netGrowth', money(total - principal))}\n${message('compoundNote')}`];
    } },
    loan: { title: ['Kredi ödeme planı', 'Loan repayment schedule'], group: 'finance', fields: ['principal', 'annualInterest', 'term'], run: ([principal, annual, months], { money, message }) => {
        const { rate, payment, total } = loanTotals(principal, annual, months);
        if (![payment, total].every(Number.isFinite)) return [null, message('invalidNumber')];
        let balance = principal;
        const rows = Array.from({ length: months }, (_, index) => {
            const interest = balance * rate;
            const paidPrincipal = index === months - 1 ? balance : Math.min(balance, Math.max(0, payment - interest));
            balance = Math.max(0, balance - paidPrincipal);
            return [index + 1, money(paidPrincipal + interest), money(paidPrincipal), money(interest), money(balance)];
        });
        return [message('monthlyPayment', money(payment)), `${message('loanTotal', money(total), money(total - principal))}\n${message('loanNote')}`, resultTable(['monthColumn', 'paymentColumn', 'principalColumn', 'interestColumn', 'balanceColumn'].map(key => message(key)), rows)];
    } },
    loanCompare: { title: ['Kredi vadesi karşılaştırması', 'Loan term comparison'], group: 'finance', fields: ['principal', 'annualInterest', 'termA', 'termB', 'termC'], run: ([principal, annual, ...terms], { money, message }) => {
        const totals = terms.map(months => loanTotals(principal, annual, months));
        const rows = totals.map(({ payment, total }, i) => [terms[i], money(payment), money(total), money(total - principal)]);
        return [message('lowestTotal', money(Math.min(...totals.map(row => row.total)))), message('loanNote'), resultTable(['monthColumn', 'paymentColumn', 'totalColumn', 'interestColumn'].map(key => message(key)), rows)];
    } },
    paint: { title: ['Boya ihtiyacı', 'Paint coverage estimate'], group: 'planning', fields: ['areaM2', 'openings', 'coverage', 'coats', 'waste', 'containerLiters'], run: ([area, openings, coverage, coats, waste, can], { measure, number, message }) => {
        if (openings > area) return [null, message('invalidOpenings')];
        const liters = (area - openings) * coats / coverage * (1 + waste / 100);
        return [measure(liters, 'L'), message('cans', number(Math.ceil(liters / can)))];
    } },
    flooring: { title: ['Fayans ve parke adedi', 'Tile and flooring quantity'], group: 'planning', fields: ['areaM2', 'pieceWidth', 'pieceLength', 'waste', 'piecesBox'], run: ([area, width, length, waste, box], { number, measure, message }) => {
        const areaWithWaste = area * (1 + waste / 100);
        const pieces = Math.ceil(areaWithWaste / (width * length / 10000));
        return [message('pieces', number(pieces)), `${message('boxes', number(Math.ceil(pieces / box)))}\n${message('areaWithWaste', measure(areaWithWaste, 'm²'))}`];
    } },
    appliance: { title: ['Klima ve ısıtıcı gideri', 'AC and heater energy cost'], group: 'planning', fields: ['watts', 'dailyHours', 'dutyCycle', 'usageDays', 'energyPrice'], run: ([watts, hours, duty, days, price], { measure, money, message }) => {
        const energy = watts * hours * days * duty / 100000;
        return [money(energy * price), message('usageDetail', measure(energy, 'kWh'), days)];
    } },
    deviceCompare: { title: ['Cihaz gideri karşılaştırması', 'Device energy cost comparison'], group: 'planning', fields: ['wattsA', 'wattsB', 'wattsC', 'dailyHours', 'dutyCycle', 'usageDays', 'energyPrice'], run: ([a, b, c, hours, duty, days, price], { measure, money, message }) => {
        const energies = [a, b, c].map(watts => watts * hours * days * duty / 100000);
        const costs = energies.map(kwh => kwh * price);
        const rows = energies.map((energy, i) => ['ABC'[i], measure(energy, 'kWh'), money(costs[i])]);
        return [message('lowestTotal', money(Math.min(...costs))), message('usageDaysDetail', days), resultTable(['option', 'energyColumn', 'totalColumn'].map(key => message(key)), rows)];
    } },
    vehicleCompare: { title: ['Araç yakıt maliyeti karşılaştırması', 'Vehicle fuel cost comparison'], group: 'travel', fields: ['distance', 'annualKm', 'consumptionA', 'consumptionB', 'fuelPrice'], run: ([distance, annualKm, a, b, price], { measure, money, message }) => {
        const rows = [a, b].map((consumption, i) => {
            const perKm = consumption * price / 100;
            return ['AB'[i], measure(consumption * distance / 100, 'L'), money(distance * perKm), money(perKm, 4), money(perKm * annualKm)];
        });
        return [message('annualDifference', money(Math.abs(a - b) * price * annualKm / 100)), '', resultTable(['option', 'fuelColumn', 'tripColumn', 'perKmColumn', 'yearColumn'].map(key => message(key)), rows)];
    } },
    evCharge: { title: ['Elektrikli araç şarj süresi ve maliyeti', 'EV charging time and cost'], group: 'travel', fields: ['battery', 'chargeFrom', 'chargeTo', 'chargePower', 'chargeEfficiency', 'energyPrice'], run: ([battery, from, to, power, efficiency, price], { measure, duration, money, message }) => {
        if (to < from) return [null, message('invalidChargeTarget')];
        const stored = battery * (to - from) / 100;
        const drawn = stored * 100 / efficiency;
        return [duration(drawn / power * 3600), `${message('chargingEnergy', measure(drawn, 'kWh'), measure(stored, 'kWh'))}\n${message('estimatedCost', money(drawn * price))}`];
    } },
    tripTime: { title: ['Yolculuk süresi', 'Travel time'], group: 'travel', fields: ['distance', 'tripSpeed', 'restMinutes'], run: ([distance, speed, stop], { duration, message }) => {
        const drive = distance / speed * 3600;
        return [duration(drive + stop * 60), message('driveTime', duration(drive))];
    } },
    recipe: { title: ['Tarif porsiyonu ölçekleme', 'Recipe serving scaler'], group: 'kitchen', fields: ['recipeAmount', 'recipeServings', 'targetServings'], run: ([amount, servings, target], { number, message }) => [number(amount / servings * target), message('recipeScale', number(target / servings))] },
    oven: { title: ['Fırın sıcaklığı', 'Oven temperature'], group: 'kitchen', fields: ['ovenTemperature', 'temperatureFrom'], run: ([temperature, from], { measure }) => {
        const to = from === '°C' ? '°F' : '°C';
        return [measure(convertUnit('temperature', temperature, from, to), to)];
    } },
    ingredientWeight: { title: ['Malzemeye göre bardak ve gram', 'Ingredient cup and gram conversion'], group: 'kitchen', fields: ['ingredient', 'ingredientAmount', 'ingredientFrom'], run: ([ingredient, amount, from], { measure, number, message }) => {
        const grams = ingredientWeights[ingredient];
        return [from === 'cup' ? measure(amount * grams, 'g') : message('cups', number(amount / grams)), message('ingredientEstimate', grams)];
    } },
    dateShift: { title: ['Tarihe gün ekleme ve çıkarma', 'Add or subtract days'], group: 'datesGroup', fields: ['start', 'dateDelta', 'dayMode'], run: ([start, days, mode], { date, message }) => [date(shiftDate(start, days, mode)), mode === 'working' ? message('weekdayNote') : ''] },
    weekdays: { title: ['İki tarih arasındaki iş günü', 'Weekdays between dates'], group: 'datesGroup', fields: ['start', 'end'], run: ([start, end], { measure, message }) => [measure(weekdaysBetween(start, end), 'd'), `${message('weekdayInterval')}\n${message('weekdayNote')}`] },
    timeZone: { title: ['Şehirler arası saat farkı', 'Time difference between cities'], group: 'datesGroup', fields: ['instant', 'cityFrom', 'cityTo'], run: ([instant, from, to], { date, localized, measure, message }) => {
        const difference = zoneOffset(instant, to) - zoneOffset(instant, from);
        return [`${difference > 0 ? '+' : ''}${measure(difference / 60, 'h')}`, `${localized(cityOptions[from])} · ${date(instant, from)}\n${localized(cityOptions[to])} · ${date(instant, to)}\n${message('secondCityOffset')}`];
    } },
    screenDensity: { title: ['Ekran çözünürlüğü ve piksel yoğunluğu', 'Screen resolution and pixel density'], group: 'technical', fields: ['pixels', 'pixelHeight', 'diagonal'], run: ([width, height, diagonal], { measure, message }) => [measure(Math.hypot(width, height) / diagonal, 'ppi'), message('megapixels', measure(width * height / 1e6, 'MP'))] },
    print: { title: ['Baskı boyutu', 'Print size'], group: 'technical', fields: ['pixels', 'pixelHeight', 'ppi'], run: ([width, height, ppi], { number, message }) => {
        const inches = [width / ppi, height / ppi];
        return [`${inches.map(value => number(value * 2.54)).join(' × ')} cm`, `${inches.map(number).join(' × ')} in`, { transfers: { printWidth: inches[0] * 2.54 } }];
    } },
    proportion: { title: ['Oran-orantı', 'Proportion'], group: 'math', fields: ['ratioA', 'ratioB', 'ratioC'], run: ([a, b, c], { number, message }) => a === 0 ? [null, message('invalidRatio')] : [number(c / a * b), message('directProportion')] },
    reversePercent: { title: ['Ters yüzde hesabı', 'Reverse percentage'], group: 'math', fields: ['resultPercent', 'deltaPercent'], run: ([value, change], { number, message }) => [number(value / (1 + change / 100)), message('originalValue')] },
    weighted: { title: ['Ağırlıklı ortalama', 'Weighted average'], group: 'math', fields: ['weightedValues'], run: ([input], { parseDecimal, number, message }) => {
        const rows = input.split(/\r?\n/).filter(line => line.trim()).map(line => line.split(';').map(parseDecimal));
        if (rows.some(row => row.length !== 2 || row.some(value => !Number.isFinite(value)) || row[1] < 0)) return [null, message('weightedInvalid')];
        const weights = rows.reduce((sum, [, weight]) => sum + weight, 0);
        if (weights <= 0 || !Number.isFinite(weights)) return [null, message('weightZero')];
        const average = rows.reduce((sum, [value, weight]) => sum + value * (weight / weights), 0);
        return [number(average), message('weightTotal', number(weights))];
    } },
    radix: { title: ['Sayı tabanı dönüşümü', 'Number base conversion'], group: 'math', fields: ['radixValue', 'radixFrom', 'radixTo'], run: ([value, from, to], { message }) => {
        const converted = changeRadix(value, from, to);
        return converted === null ? [null, message('invalidRadix')] : [converted, message('baseDetail', from, to)];
    } }
});

Object.assign(toolText, {
    finance: ['Finans ve alışveriş', 'Finance and shopping'], travel: ['Ulaşım', 'Travel'], kitchen: ['Mutfak', 'Kitchen'],
    datesGroup: ['Tarih ve saat', 'Dates and time'], technical: ['Ekran ve baskı', 'Screen and print'], math: ['Matematik', 'Mathematics'],
    grossPrice: ['KDV dâhil: {0}', 'Incl. VAT: {0}'], netPrice: ['KDV hariç: {0}', 'Excl. VAT: {0}'], vatAmount: ['KDV tutarı: {0}', 'VAT amount: {0}'],
    unitPriceResult: ['En düşük: {0} / {1}', 'Lowest: {0} / {1}'], option: ['Seçenek', 'Option'], unitPriceColumn: ['Birim fiyat', 'Unit price'],
    differenceColumn: ['En düşükten farkı', 'Above lowest'], totalColumn: ['Toplam', 'Total'], cashDifferenceColumn: ['Peşin fiyattan farkı', 'Difference from cash'],
    lowestTotal: ['En düşük toplam: {0}', 'Lowest total: {0}'], cashPriceDetail: ['Peşin fiyat: {0}', 'Cash price: {0}'],
    netGrowth: ['Getiri farkı: {0}', 'Investment growth: {0}'], compoundNote: ['Sabit oran, tek başlangıç yatırımı ve vergi/masraf hariç.', 'Constant rate and one initial investment. Taxes and fees excluded.'],
    monthlyPayment: ['Aylık ödeme: {0}', 'Monthly payment: {0}'], loanTotal: ['Toplam ödeme: {0} · Toplam faiz: {1}', 'Total paid: {0} · Total interest: {1}'],
    loanNote: ['Sabit faiz ve eşit aylık ödeme. Vergi, sigorta ve masraf hariç.', 'Fixed interest rate and equal monthly payments. Taxes, insurance and fees excluded.'],
    monthColumn: ['Ay', 'Month'], paymentColumn: ['Ödeme', 'Payment'], principalColumn: ['Anapara', 'Principal'], interestColumn: ['Faiz', 'Interest'], balanceColumn: ['Kalan borç', 'Balance'],
    invalidOpenings: ['Kapı ve pencere alanı toplam alanı aşamaz.', 'Door and window area cannot exceed the total area.'], cans: ['Alınacak kutu: {0}', 'Cans to buy: {0}'],
    pieces: ['{0} parça', '{0} pieces'], boxes: ['Alınacak kutu: {0}', 'Boxes to buy: {0}'], areaWithWaste: ['Fire dâhil alan: {0}', 'Area including allowance: {0}'],
    usageDetail: ['{1} günde tüketim: {0}', 'Energy used in {1} days: {0}'], usageDaysDetail: ['Hesaplanan dönem: {0} gün', 'Period compared: {0} days'],
    energyColumn: ['Tüketim', 'Energy used'], annualDifference: ['Yıllık fark: {0}', 'Annual difference: {0}'], fuelColumn: ['Yolculuk yakıtı', 'Trip fuel'],
    tripColumn: ['Yolculuk maliyeti', 'Trip cost'], perKmColumn: ['Maliyet / km', 'Cost / km'], yearColumn: ['Yıllık maliyet', 'Annual cost'],
    invalidChargeTarget: ['Hedef şarj başlangıç şarjından düşük olamaz.', 'Target charge cannot be lower than starting charge.'],
    chargingEnergy: ['Şebekeden: {0} · Bataryaya: {1}', 'From the grid: {0} · Into the battery: {1}'], driveTime: ['Mola hariç sürüş: {0}', 'Driving time before breaks: {0}'],
    recipeScale: ['Ölçek: ×{0}. Sonuç girilen ölçü birimindedir.', 'Scale: ×{0}. The result uses the same unit as the input.'], cups: ['{0} bardak', '{0} cups'],
    ingredientEstimate: ['1 ABD bardağı ≈ {0} g. Sonuç doldurma biçimine göre değişebilir.', '1 US cup ≈ {0} g. Results depend on how the cup is filled.'],
    weekdayNote: ['Cumartesi ve pazar hariç. Resmî tatiller dâhil.', 'Saturday and Sunday excluded. Public holidays included.'],
    weekdayInterval: ['İlk gün dâhil, son gün hariç.', 'First date included, last date excluded.'], secondCityOffset: ['İkinci şehrin birinciye göre farkı.', 'Second city’s offset relative to the first.'],
    megapixels: ['Toplam çözünürlük: {0}', 'Total resolution: {0}'], directProportion: ['Doğru orantı: sonuç = yeni A × B / A', 'Direct proportion: result = new A × B / A'],
    invalidRatio: ['A değeri sıfırdan farklı olmalı.', 'Value A must be nonzero.'],
    originalValue: ['Yüzde değişiminden önceki tutar', 'Amount before the percentage change'], weightedInvalid: ['Her satıra geçerli bir değer ve sıfır veya pozitif ağırlık girin (ör. 70; 2).', 'Enter a valid value and a nonnegative weight on each line (e.g. 70; 2).'],
    weightZero: ['Ağırlıkların toplamı sıfırdan büyük olmalı.', 'The sum of the weights must be positive.'], weightTotal: ['Toplam ağırlık: {0}', 'Total weight: {0}'],
    invalidRadix: ['Kaynak tabana uygun, en fazla 512 basamaklı bir tam sayı girin.', 'Enter a valid integer for the source base, up to 512 digits.'],
    baseDetail: ['Taban {0} → {1}', 'Base {0} → {1}'],
    toolSearch: ['Araçlarda ara', 'Search tools'], favorites: ['Favoriler', 'Favorites'], favoriteAdd: ['Favorilere ekle: {0}', 'Add to favorites: {0}'],
    favoriteRemove: ['Favorilerden çıkar: {0}', 'Remove from favorites: {0}'], matchCount: ['{0} araç bulundu.', '{0} tools found.'],
    noMatches: ['Aramanızla eşleşen araç yok.', 'No tools match your search.'], noFavorites: ['Henüz favoriniz yok.', 'No favorites yet.'],
    batchTitle: ['Toplu dönüşüm', 'Batch conversion'], batchValues: ['Değer listesi', 'Values to convert'],
    batchHelp: ['Değerleri ayrı satırlara yazın veya noktalı virgülle ayırın.', 'Put each value on a new line or separate values with semicolons.'],
    batchRun: ['Listeyi dönüştür', 'Convert list'], exportCsv: ['CSV’yi indir', 'Download CSV'],
    batchCount: ['{0} değer dönüştürüldü.', '{0} values converted.'], batchErrors: ['{0} satır geçersiz.', '{0} invalid rows.'],
    batchEmpty: ['Dönüştürmek için en az bir değer girin.', 'Enter at least one value to convert.'], batchLimit: ['Tek seferde en fazla 1.000 değer girin.', 'Enter at most 1,000 values at a time.'],
    batchChanged: ['Birimler veya değerler değişti. Listeyi yeniden dönüştürün.', 'Units or values changed. Convert the list again.'],
    batchFrom: ['Girdi ({0})', 'Input ({0})'], batchTo: ['Sonuç ({0})', 'Result ({0})'], calculationDetails: ['Ayrıntılı sonuçlar', 'Detailed results'],
    transferPaint: ['Duvar alanını boya hesabında kullan', 'Use wall area for paint'], transferFloor: ['Zemin alanını parke hesabında kullan', 'Use floor area for flooring'],
    transferPrint: ['Baskı genişliğini çevir', 'Convert print width']
});
