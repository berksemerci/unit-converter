const units = {
    length: ['Uzunluk', 'Length', { km: 1000, m: 1, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 }, 'km', 'mi'],
    mass: ['Ağırlık', 'Weight', { kg: 1, g: 0.001, mg: 0.000001, t: 1000, lb: 0.45359237, oz: 0.028349523125 }, 'kg', 'lb'],
    temperature: ['Sıcaklık', 'Temperature', { '°C': 1, '°F': 1, K: 1 }, '°C', '°F'],
    volume: ['Hacim', 'Volume', { L: 1, mL: 0.001, 'm³': 1000, 'gal (US)': 3.785411784, 'gal (UK)': 4.54609, 'cup (US)': 0.2365882365, 'fl oz (US)': 0.0295735295625 }, 'L', 'gal (US)'],
    speed: ['Hız', 'Speed', { 'km/h': 1 / 3.6, 'm/s': 1, mph: 0.44704, kn: 1852 / 3600 }, 'km/h', 'mph'],
    dataSize: ['Veri boyutu', 'Data size', { bit: 0.125, B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 2 ** 10, MiB: 2 ** 20, GiB: 2 ** 30, TiB: 2 ** 40 }, 'GB', 'GiB'],
    dataRate: ['Veri aktarım hızı', 'Data transfer rate', { kbps: 1e3, Mbps: 1e6, Gbps: 1e9, 'KB/s': 8e3, 'MB/s': 8e6, 'MiB/s': 8 * 2 ** 20, 'GB/s': 8e9 }, 'Mbps', 'MB/s'],
    area: ['Alan', 'Area', { 'm²': 1, 'cm²': 1e-4, 'km²': 1e6, ha: 1e4, da: 1e3, 'ft²': 0.09290304, acre: 4046.8564224 }, 'm²', 'ft²'],
    time: ['Zaman', 'Time', { ms: 0.001, s: 1, min: 60, h: 3600, d: 86400, wk: 604800 }, 'h', 'min'],
    fuel: ['Yakıt tüketimi', 'Fuel economy', { 'L/100 km': 0, 'km/L': 100, 'mpg (US)': 235.214583333333, 'mpg (UK)': 282.480936331822 }, 'L/100 km', 'mpg (US)'],
    energy: ['Enerji', 'Energy', { J: 1, kJ: 1e3, Wh: 3600, kWh: 3.6e6, cal: 4.184, kcal: 4184 }, 'kWh', 'kJ'],
    currency: ['Para birimi', 'Currency', { TRY: 1, USD: 1, EUR: 1, GBP: 1, CHF: 1, JPY: 1, CAD: 1, AUD: 1, CNY: 1, SEK: 1, NOK: 1, PLN: 1 }, 'USD', 'TRY']
};

const turkishUnits = { 'km/h': 'km/sa', 'm/s': 'm/sn', 'KB/s': 'KB/sn', 'MB/s': 'MB/sn', 'MiB/s': 'MiB/sn', 'GB/s': 'GB/sn', d: 'gün', h: 'sa', min: 'dk', s: 'sn', wk: 'hafta' };

const unitNames = {
    km: ['Kilometre', 'Kilometer'], m: ['Metre', 'Meter'], cm: ['Santimetre', 'Centimeter'], mm: ['Milimetre', 'Millimeter'],
    mi: ['Mil', 'Mile'], yd: ['Yarda', 'Yard'], ft: ['Fit', 'Foot'], in: ['İnç', 'Inch'],
    kg: ['Kilogram', 'Kilogram'], g: ['Gram', 'Gram'], mg: ['Miligram', 'Milligram'], t: ['Metrik ton', 'Metric ton'], lb: ['Pound', 'Pound'], oz: ['Ons', 'Ounce'],
    '°C': ['Santigrat', 'Celsius'], '°F': ['Fahrenhayt', 'Fahrenheit'], K: ['Kelvin', 'Kelvin'], L: ['Litre', 'Liter'], mL: ['Mililitre', 'Milliliter'],
    'm³': ['Metreküp', 'Cubic meter'], 'gal (US)': ['ABD galonu', 'US gallon'], 'gal (UK)': ['İngiliz galonu', 'Imperial gallon'],
    'cup (US)': ['ABD ölçü bardağı', 'US cup'], 'fl oz (US)': ['ABD sıvı onsu', 'US fluid ounce'],
    'km/h': ['Saatte kilometre', 'Kilometers per hour'], 'm/s': ['Saniyede metre', 'Meters per second'], mph: ['Saatte mil', 'Miles per hour'], kn: ['Knot', 'Knot'],
    B: ['Bayt', 'Byte'], KB: ['Kilobayt', 'Kilobyte'], MB: ['Megabayt', 'Megabyte'], GB: ['Gigabayt', 'Gigabyte'], TB: ['Terabayt', 'Terabyte'],
    KiB: ['Kibibayt', 'Kibibyte'], MiB: ['Mebibayt', 'Mebibyte'], GiB: ['Gibibayt', 'Gibibyte'], TiB: ['Tebibayt', 'Tebibyte'],
    kbps: ['Saniyede kilobit', 'Kilobits per second'], Mbps: ['Saniyede megabit', 'Megabits per second'], Gbps: ['Saniyede gigabit', 'Gigabits per second'],
    'KB/s': ['Saniyede kilobayt', 'Kilobytes per second'], 'MB/s': ['Saniyede megabayt', 'Megabytes per second'],
    'MiB/s': ['Saniyede mebibayt', 'Mebibytes per second'], 'GB/s': ['Saniyede gigabayt', 'Gigabytes per second'],
    'm²': ['Metrekare', 'Square meter'], 'cm²': ['Santimetrekare', 'Square centimeter'], 'km²': ['Kilometrekare', 'Square kilometer'],
    ha: ['Hektar', 'Hectare'], da: ['Dekar', 'Decare'], 'ft²': ['Fit kare', 'Square foot'], acre: ['Akra', 'Acre'],
    ms: ['Milisaniye', 'Millisecond'], s: ['Saniye', 'Second'], min: ['Dakika', 'Minute'], h: ['Saat', 'Hour'], d: ['Gün', 'Day'], wk: ['Hafta', 'Week'],
    'L/100 km': ['100 km’de litre', 'Liters per 100 km'], 'km/L': ['Litre başına kilometre', 'Kilometers per liter'],
    'mpg (US)': ['ABD galonu başına mil', 'Miles per US gallon'], 'mpg (UK)': ['İngiliz galonu başına mil', 'Miles per imperial gallon'],
    J: ['Joule', 'Joule'], kJ: ['Kilojoule', 'Kilojoule'], Wh: ['Watt saat', 'Watt-hour'], kWh: ['Kilowatt saat', 'Kilowatt-hour'],
    cal: ['Kalori', 'Calorie'], kcal: ['Kilokalori', 'Kilocalorie'], Pa: ['Pascal', 'Pascal'], kPa: ['Kilopascal', 'Kilopascal'], MPa: ['Megapascal', 'Megapascal'],
    mbar: ['Milibar', 'Millibar'], atm: ['Standart atmosfer', 'Standard atmosphere'], psi: ['İnç kare başına pound-kuvvet', 'Pound-force per square inch'],
    W: ['Watt', 'Watt'], kW: ['Kilowatt', 'Kilowatt'], MW: ['Megawatt', 'Megawatt'], 'hp (US)': ['Mekanik beygir gücü', 'Mechanical horsepower'], PS: ['Metrik beygir gücü', 'Metric horsepower'],
    'N·m': ['Newton metre', 'Newton meter'], 'kN·m': ['Kilonewton metre', 'Kilonewton meter'],
    'lbf·ft': ['Pound-kuvvet fit', 'Pound-force foot'], 'lbf·in': ['Pound-kuvvet inç', 'Pound-force inch'],
    Hz: ['Hertz', 'Hertz'], kHz: ['Kilohertz', 'Kilohertz'], MHz: ['Megahertz', 'Megahertz'], GHz: ['Gigahertz', 'Gigahertz'], rpm: ['Dakikadaki devir', 'Revolutions per minute'],
    '°': ['Derece', 'Degree'], rad: ['Radyan', 'Radian'], grad: ['Gradyan', 'Gradian'], turn: ['Tam tur', 'Full turn'],
    'kg/m³': ['Metreküp başına kilogram', 'Kilograms per cubic meter'], 'g/cm³': ['Santimetreküp başına gram', 'Grams per cubic centimeter'],
    'g/mL': ['Mililitre başına gram', 'Grams per milliliter'], 'kg/L': ['Litre başına kilogram', 'Kilograms per liter'],
    'lb/ft³': ['Fit küp başına pound', 'Pounds per cubic foot'], ppi: ['İnç başına piksel', 'Pixels per inch'], 'px/cm': ['Santimetre başına piksel', 'Pixels per centimeter']
};

function convertUnit(category, amount, from, to) {
    const factors = units[category][2];
    if (category === 'temperature') {
        const celsius = from === '°F' ? (amount - 32) * 5 / 9 : from === 'K' ? amount - 273.15 : amount;
        if (celsius < -273.15 - 1e-10) return NaN;
        if (from === to) return amount;
        return to === '°F' ? celsius * 9 / 5 + 32 : to === 'K' ? Math.max(0, celsius + 273.15) : celsius;
    }
    if (category === 'fuel') {
        if (amount <= 0) return NaN;
        if (from === to) return amount;
        const consumption = from === 'L/100 km' ? amount : factors[from] / amount;
        return to === 'L/100 km' ? consumption : factors[to] / consumption;
    }
    return amount * (factors[from] / factors[to]);
}

const calculatorFields = {
    downloadSize: ['Dosya boyutu', 'File size', 1, 0],
    downloadUnit: ['Boyut birimi', 'Size unit', 'GB', Object.fromEntries(['TB', 'GB', 'MB', 'KB', 'TiB', 'GiB', 'MiB', 'KiB'].map(unit => [unit, [unit, unit]]))],
    downloadRate: ['İndirme hızı (Mbps)', 'Download speed (Mbps)', 100, 0, true],
    file: ['Dosya boyutu (GB)', 'File size (GB)', 10, 0],
    speed: ['Aktarım hızı (Mbps)', 'Transfer speed (Mbps)', 100, 0, true],
    upload: ['Yükleme hızı (Mbps)', 'Upload speed (Mbps)', 20, 0, true],
    minutes: ['Süre (dakika)', 'Time (minutes)', 15, 0, true],
    progress: ['Tamamlanan (%)', 'Completed (%)', 60, 0, false, 100],
    firstSpeed: ['Birinci hız (Mbps)', 'First speed (Mbps)', 50, 0, true],
    secondSpeed: ['İkinci hız (Mbps)', 'Second speed (Mbps)', 100, 0, true],
    thirdSpeed: ['Üçüncü hız (Mbps)', 'Third speed (Mbps)', 250, 0, true],
    initial: ['İlk değer', 'Initial value', 80],
    final: ['Son değer', 'Final value', 100],
    price: ['İlk fiyat', 'Original price', 1000, 0],
    percent: ['İndirim (%)', 'Discount (%)', 20, 0, false, 100],
    start: ['Başlangıç tarihi', 'Start date', '', 'date'],
    end: ['Bitiş tarihi', 'End date', '', 'date'],
    distance: ['Mesafe (km)', 'Distance (km)', 360, 0],
    consumption: ['Ortalama tüketim (L/100 km)', 'Average consumption (L/100 km)', 7, 0],
    fuelPrice: ['Litre fiyatı', 'Price per liter', 45, 0],
    watts: ['Cihaz gücü (W)', 'Device power (W)', 1500, 0],
    hours: ['Kullanım süresi (saat)', 'Usage time (hours)', 2, 0],
    energyPrice: ['kWh başına fiyat', 'Price per kWh', 3, 0],
    people: ['Kişi sayısı', 'Number of people', 4, 1, false, undefined, true],
    bill: ['Toplam tutar', 'Total amount', 1200, 0],
    tip: ['Bahşiş (%)', 'Tip (%)', 10, 0],
    width: ['Genişlik (m)', 'Width (m)', 4, 0],
    depth: ['Uzunluk (m)', 'Length (m)', 5, 0],
    height: ['Yükseklik (m)', 'Height (m)', 2.8, 0]
};

const transferSeconds = (gigabytes, megabitsPerSecond) => gigabytes * 8000 / megabitsPerSecond;

const calculators = {
    download: { title: ['İndirme süresi', 'Download time'], group: 'digital', fields: ['downloadSize', 'downloadUnit', 'downloadRate'], run: ([size, unit, speed], { duration }) => [duration(transferSeconds(convertUnit('dataSize', size, unit, 'GB'), speed))] },
    upload: { title: ['Yükleme süresi', 'Upload time'], group: 'digital', fields: ['file', 'upload'], run: ([gb, mbps], { duration }) => [duration(transferSeconds(gb, mbps))] },
    requiredSpeed: { title: ['Gerekli aktarım hızı', 'Required transfer speed'], group: 'digital', fields: ['file', 'minutes'], run: ([gb, min], { measure }) => [measure(transferSeconds(gb, 1) / (min * 60), 'Mbps')] },
    remaining: { title: ['Kalan indirme süresi', 'Remaining download time'], group: 'digital', fields: ['file', 'progress', 'speed'], run: ([gb, progress, mbps], { duration, measure, message }) => {
        const remaining = gb * (100 - progress) / 100;
        return [duration(transferSeconds(remaining, mbps)), message('remainingData', measure(remaining, 'GB'))];
    } },
    capacity: { title: ['Süreye göre dosya boyutu', 'Transfer size by time'], group: 'digital', fields: ['speed', 'minutes'], run: ([mbps, min], { measure }) => [measure(mbps * min * 60 / 8000, 'GB')] },
    compare: { title: ['Bağlantı hızı karşılaştırması', 'Connection speed comparison'], group: 'digital', fields: ['file', 'firstSpeed', 'secondSpeed', 'thirdSpeed'], run: ([gb, ...speeds], { duration, measure, message }) => {
        const fastest = Math.max(...speeds);
        const rows = speeds.map(speed => `${measure(speed, 'Mbps')} → ${duration(transferSeconds(gb, speed))}`);
        return [message('fastest', measure(fastest, 'Mbps')), rows.join('\n')];
    } },
    percentage: { title: ['Yüzde değişimi', 'Percentage change'], group: 'daily', fields: ['initial', 'final'], run: ([initial, final], { number, percent, message }) => initial === 0
        ? [null, message('zeroBase')]
        : [percent((final - initial) / Math.abs(initial)), message('difference', number(final - initial))] },
    discount: { title: ['İndirimli fiyat', 'Discounted price'], group: 'daily', fields: ['price', 'percent'], run: ([price, percent], { number, message }) => {
        const savings = price * percent / 100;
        return [number(price - savings), message('savings', number(savings))];
    } },
    split: { title: ['Hesap bölüşme', 'Bill splitting'], group: 'daily', fields: ['bill', 'tip', 'people'], run: ([amount, tip, people], { number, message }) => {
        const total = amount * (1 + tip / 100);
        return [message('perPerson', number(total / people)), message('totalCost', number(total))];
    } },
    dates: { title: ['İki tarih arası', 'Days between dates'], group: 'datesGroup', fields: ['start', 'end'], run: ([start, end], { measure }) => [measure(Math.abs(end - start) / 86400000, 'd')] },
    fuelCost: { title: ['Yolculuk yakıt maliyeti', 'Trip fuel cost'], group: 'travel', fields: ['distance', 'consumption', 'fuelPrice'], run: ([km, consumption, price], { number, measure, message }) => {
        const fuel = km * consumption / 100;
        return [number(fuel * price), message('fuelUsed', measure(fuel, 'L'))];
    } },
    electricity: { title: ['Elektrik tüketimi ve maliyeti', 'Electricity use and cost'], group: 'planning', fields: ['watts', 'hours', 'energyPrice'], run: ([watts, hours, price], { number, measure, message }) => {
        const energy = watts * hours / 1000;
        return [measure(energy, 'kWh'), message('estimatedCost', number(energy * price))];
    } },
    room: { title: ['Oda alanı ve hacmi', 'Room area and volume'], group: 'planning', fields: ['width', 'depth', 'height'], run: ([width, depth, height], { measure, message }) => {
        const floor = width * depth;
        const wall = 2 * (width + depth) * height;
        return [measure(floor, 'm²'), [message('volume', measure(floor * height, 'm³')), message('wallArea', measure(wall, 'm²'))].join('\n'), { transfers: { floor, wall } }];
    } }
};

const toolText = {
    browseTools: ['Araç rehberi', 'Tool directory'],
    skipToWorkspace: ['Çalışma alanına geç', 'Skip to workspace'],
    measurements: ['Temel ölçüler', 'Everyday units'], physical: ['Teknik birimler', 'Technical units'],
    digitalUnits: ['Dijital birimler', 'Digital units'], currencyUnits: ['Döviz', 'Exchange rates'],
    navigation: ['Araç türü', 'Tool type'], convertTab: ['Dönüştür', 'Convert'], calculateTab: ['Hesapla', 'Calculate'],
    amountLabel: ['Değer', 'Value'], fromLabel: ['Başlangıç birimi', 'From unit'], toLabel: ['Hedef birim', 'To unit'],
    swapLabel: ['Birimleri değiştir', 'Swap units'], resultLabel: ['Sonuç', 'Result'],
    copyResult: ['Sonucu kopyala', 'Copy result'], copied: ['Panoya kopyalandı', 'Copied to clipboard'], copyFailed: ['Sonuç panoya kopyalanamadı.', 'Could not copy the result to the clipboard.'],
    rateDateLabel: ['Kur tarihi (isteğe bağlı)', 'Rate date (optional)'], rateSource: ['Kur kaynağı · Frankfurter', 'Rate source · Frankfurter'],
    rateAsOf: ['Referans kuru · {0}', 'Reference rate · {0}'], rateLoading: ['Kur yükleniyor…', 'Loading exchange rate…'],
    rateError: ['Kur yüklenemedi. Bağlantınızı veya seçtiğiniz tarihi kontrol edin.', 'Could not load the rate. Check your connection or the selected date.'],
    retryRate: ['Yeniden dene', 'Try again'], invalidNumber: ['Geçerli bir sayı girin.', 'Enter a valid number.'],
    invalidTemperature: ['Sıcaklık mutlak sıfırın altında olamaz.', 'Temperature cannot be below absolute zero.'],
    invalidFuel: ['Yakıt tüketimi sıfırdan büyük olmalı.', 'Fuel economy must be greater than zero.'],
    digital: ['Dijital aktarım', 'Data transfer'], daily: ['Günlük hesaplar', 'Everyday calculations'], planning: ['Ev ve tadilat', 'Home and renovation'],
    remainingData: ['Kalan veri: {0}', 'Data remaining: {0}'], fastest: ['En hızlı: {0}', 'Fastest: {0}'],
    zeroBase: ['Yüzde değişimini hesaplamak için ilk değer sıfırdan farklı olmalı.', 'The initial value must be nonzero to calculate percentage change.'],
    difference: ['Fark: {0}', 'Difference: {0}'], savings: ['Tasarruf: {0}', 'Savings: {0}'],
    perPerson: ['Kişi başı {0}', '{0} per person'], totalCost: ['Toplam: {0}', 'Total: {0}'],
    fuelUsed: ['Yakıt: {0}', 'Fuel: {0}'], estimatedCost: ['Tahmini maliyet: {0}', 'Estimated cost: {0}'],
    volume: ['Hacim: {0}', 'Volume: {0}'], wallArea: ['Duvar alanı (boşluklar dâhil): {0}', 'Wall area (including openings): {0}']
};
