(() => {
    const byId = id => document.getElementById(id);
    const amount = byId('convertAmount');
    const from = byId('convertFrom');
    const to = byId('convertTo');
    const rateDate = byId('rateDate');
    const retryRate = byId('retryRate');
    const fields = byId('calculatorFields');
    const search = byId('toolSearch');
    const favoritesToggle = byId('showFavorites');
    const directoryToggle = byId('directoryToggle');
    const batchValues = byId('batchValues');
    const batchExport = byId('exportBatch');
    const favoritesKey = 'unit-converter-favorites';
    const calculatorValues = new Map();
    const unitSelections = new Map();
    const rates = new Map();
    const converterGroups = {
        measurements: ['length', 'mass', 'temperature', 'volume', 'speed', 'area', 'time', 'fuel'],
        digitalUnits: ['dataSize', 'dataRate', 'pixelDensity'],
        physical: ['energy', 'pressure', 'power', 'torque', 'frequency', 'angle', 'density'],
        currencyUnits: ['currency']
    };
    const groupIcons = {
        measurements: 'ruler', digitalUnits: 'data', physical: 'technical', currencyUnits: 'coins',
        digital: 'data', daily: 'calc', finance: 'coins', planning: 'home', travel: 'car',
        kitchen: 'kitchen', datesGroup: 'calendar', technical: 'technical', math: 'percent'
    };
    const calculatorGroups = ['digital', 'daily', 'finance', 'planning', 'travel', 'kitchen', 'datesGroup', 'technical', 'math'];
    const catalog = [
        ...Object.entries(converterGroups).flatMap(([group, keys]) => keys.map(key => ({ view: 'convert', key, group, title: units[key].slice(0, 2), keywords: Object.keys(units[key][2]) }))),
        ...Object.entries(calculators).map(([key, model]) => ({ view: 'calculate', key, group: model.group, title: model.title, keywords: toolText[model.group] }))
    ];
    const toolById = new Map(catalog.map(tool => [`${tool.view}:${tool.key}`, tool]));
    const openGroups = { convert: 'measurements', calculate: 'daily' };
    const selection = { convert: 'length', calculate: 'percentage' };
    let activeView = 'convert';
    let language = 'tr';
    let locale = 'tr-TR';
    let numberFormat;
    let scientificFormat;
    let percentFormat;
    let currencyNames;
    let conversionVersion = 0;
    let batchVersion = 0;
    let batchData;
    let scenarioData;
    let favorites = new Set();
    try {
        const saved = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
        if (Array.isArray(saved)) favorites = new Set(saved.filter(value => typeof value === 'string'));
    } catch {
        // The current session can still use favorites when storage is unavailable.
    }

    const localized = pair => pair[language === 'tr' ? 0 : 1];
    const message = (key, ...values) => localized(toolText[key]).replace(/\{(\d+)\}/g, (_, index) => values[index]);
    const unitLabel = unit => language === 'tr' ? turkishUnits[unit] ?? unit : unit;
    const styledSelects = CSS.supports('appearance', 'base-select') && CSS.supports('selector(::picker(select))');
    const number = value => {
        if (!Number.isFinite(value)) return '—';
        const magnitude = Math.abs(value);
        const formatter = magnitude > 0 && (magnitude < 1e-8 || magnitude >= 1e12) ? scientificFormat : numberFormat;
        return formatter.format(value === 0 ? 0 : value);
    };
    const measure = (value, unit) => Number.isFinite(value) ? `${number(value)} ${unitLabel(unit)}` : '—';
    const percent = value => Number.isFinite(value) ? percentFormat.format(value) : '—';
    const money = (value, decimals = 2) => Number.isFinite(value)
        ? new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value)
        : '—';
    const date = (value, zone) => Number.isFinite(new Date(value).getTime())
        ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium', ...(zone ? { timeStyle: 'short' } : {}), timeZone: zone || 'UTC' }).format(value)
        : '—';

    function parseDecimal(value) {
        const text = value.trim().replace('−', '-');
        if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(text)) return NaN;
        return Number(text.replace(',', '.'));
    }

    function duration(seconds) {
        if (!Number.isFinite(seconds)) return '—';
        if (seconds === 0) return measure(0, 's');
        return formatTime(seconds);
    }

    function renderSelectOptions(select, entries, selected) {
        const options = entries.map(({ unit, code, description }) => {
            const option = new Option(description ? `${code} · ${description}` : code, unit);
            if (styledSelects && description) {
                const symbol = document.createElement('span');
                symbol.className = 'option-code';
                symbol.textContent = code;
                const name = document.createElement('span');
                name.className = 'option-description';
                name.textContent = description;
                option.replaceChildren(symbol, ' ', name);
            }
            return option;
        });
        if (styledSelects) {
            const button = document.createElement('button');
            button.type = 'button';
            button.append(document.createElement('selectedcontent'));
            select.replaceChildren(button, ...options);
        } else {
            select.replaceChildren(...options);
        }
        select.value = selected;
    }

    function icon(name) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        const use = document.createElementNS(ns, 'use');
        svg.classList.add('icon');
        svg.setAttribute('aria-hidden', 'true');
        use.setAttribute('href', `#icon-${name}`);
        svg.append(use);
        return svg;
    }

    function renderUnitOptions() {
        const [,, factors, defaultFrom, defaultTo] = units[selection.convert];
        const [selectedFrom, selectedTo] = unitSelections.get(selection.convert) ?? [defaultFrom, defaultTo];
        const currencySelected = selection.convert === 'currency';
        const entries = Object.keys(factors).map(unit => ({
            unit,
            code: unitLabel(unit),
            description: currencySelected ? currencyNames.of(unit) : (unitNames[unit] ? localized(unitNames[unit]) : '')
        }));
        renderSelectOptions(from, entries, selectedFrom);
        renderSelectOptions(to, entries, selectedTo);
        byId('rateDateField').hidden = !currencySelected;
        byId('rateSource').hidden = !currencySelected;
    }

    function showOutput(id, value, detail = '') {
        const output = byId(id);
        if (id === 'convertResult' && value && value !== '—') {
            const separator = value.indexOf(' ');
            const unit = document.createElement('span');
            unit.className = 'result-unit';
            unit.textContent = value.slice(separator + 1);
            output.replaceChildren(value.slice(0, separator), ' ', unit);
        } else {
            output.textContent = value ?? '—';
        }
        const detailElement = byId(id === 'convertResult' ? 'convertDetail' : 'calculatorDetail');
        detailElement.textContent = detail;
        detailElement.hidden = !detail;
        document.querySelector(`[data-copy="${id}"]`).disabled = !value || value === '—';
        document.querySelector(`[data-copy-status="${id}"]`).textContent = '';
    }

    function renderTable(container, { headers, rows }) {
        const table = document.createElement('table');
        table.className = 'tool-table';
        const header = table.createTHead().insertRow();
        for (const heading of headers) {
            const cell = document.createElement('th');
            cell.scope = 'col';
            cell.textContent = heading;
            header.append(cell);
        }
        const body = table.createTBody();
        for (const values of rows) {
            const row = body.insertRow();
            for (const value of values) row.insertCell().textContent = value;
        }
        container.replaceChildren(table);
    }

    function exportCsv(data, name) {
        if (!data) return;
        const serialize = value => {
            let text = String(value);
            if (/^\s*[=+\-@]/.test(text) && !/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(text)) text = `'${text}`;
            return `"${text.replaceAll('"', '""')}"`;
        };
        const content = [data.headers, ...data.rows].map(row => row.map(serialize).join(',')).join('\r\n');
        const href = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = href;
        link.download = `${name}.csv`;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(href), 1000);
    }

    function setView(view) {
        activeView = view;
        byId('converterPanel').hidden = view !== 'convert';
        byId('calculatorPanel').hidden = view !== 'calculate';
        document.querySelectorAll('[data-view]').forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.view === view)));
        renderDirectory();
    }

    function openTool(view, key) {
        const changed = selection[view] !== key;
        selection[view] = key;
        openGroups[view] = currentTool(view).group;
        if (view === 'convert') {
            renderUnitOptions();
            if (changed) invalidateBatch();
            updateConversion();
        } else {
            renderCalculator();
        }
        renderWorkspaceHeading(view);
        renderFavoriteButtons();
        setView(view);
        directoryToggle.setAttribute('aria-expanded', 'false');
        byId(view === 'convert' ? 'convertHeading' : 'calculateHeading').focus();
    }

    function renderResultExtras(extras = {}) {
        scenarioData = extras.table;
        byId('scenarioResults').hidden = !scenarioData;
        const table = byId('scenarioTable');
        if (scenarioData) renderTable(table, scenarioData);
        else table.replaceChildren();

        const transfers = byId('calculatorTransfers');
        transfers.replaceChildren();
        function addTransfer(label, value, action) {
            if (!Number.isFinite(value) || value <= 0) return;
            const button = document.createElement('button');
            button.className = 'tool-action';
            button.type = 'button';
            button.append(message(label), icon('chevron'));
            button.addEventListener('click', () => action(value));
            transfers.append(button);
        }
        function transferArea(kind, area) {
            calculatorValues.set(kind, { ...calculatorValues.get(kind), areaM2: String(area) });
            openTool('calculate', kind);
        }
        addTransfer('transferPaint', extras.transfers?.wall, area => transferArea('paint', area));
        addTransfer('transferFloor', extras.transfers?.floor, area => transferArea('flooring', area));
        addTransfer('transferPrint', extras.transfers?.printWidth, width => {
            amount.value = String(width);
            unitSelections.set('length', ['cm', 'in']);
            invalidateBatch();
            openTool('convert', 'length');
        });
        transfers.hidden = !transfers.childElementCount;
    }

    function fetchRate(base, quote, date) {
        const key = `${base}/${quote}/${date}`;
        const cached = rates.get(key);
        if (cached && cached.expires > Date.now()) return cached.request;

        const endpoint = new URL(`https://api.frankfurter.dev/v2/rate/${base}/${quote}`);
        if (date) endpoint.searchParams.set('date', date);
        const request = fetch(endpoint, { signal: AbortSignal.timeout(8000) })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then(data => {
                if (!Number.isFinite(data.rate) || data.rate <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
                    throw new Error('Invalid reference rate');
                }
                return data;
            })
            .catch(error => {
                rates.delete(key);
                throw error;
            });

        rates.set(key, { request, expires: Date.now() + 15 * 60 * 1000 });
        return request;
    }

    async function updateConversion() {
        const version = ++conversionVersion;
        const input = parseDecimal(amount.value);
        const categoryKey = selection.convert;
        const base = from.value;
        const quote = to.value;
        retryRate.hidden = true;
        amount.setAttribute('aria-invalid', 'false');
        if (!Number.isFinite(input)) {
            const hasInput = Boolean(amount.value.trim());
            amount.setAttribute('aria-invalid', String(hasInput));
            showOutput('convertResult', null, hasInput ? message('invalidNumber') : '');
            return;
        }

        if (categoryKey !== 'currency' || base === quote) {
            const converted = convertUnit(categoryKey, input, base, quote);
            let detail = '';
            if (Number.isNaN(converted)) {
                detail = message(categoryKey === 'temperature' ? 'invalidTemperature' : 'invalidFuel');
            } else if (!Number.isFinite(converted)) {
                detail = message('invalidNumber');
            }
            amount.setAttribute('aria-invalid', String(Boolean(detail)));
            showOutput('convertResult', measure(converted, quote), detail);
            return;
        }

        if (!rateDate.validity.valid) {
            showOutput('convertResult', null, message('rateError'));
            return;
        }
        showOutput('convertResult', null, message('rateLoading'));
        try {
            const data = await fetchRate(base, quote, rateDate.value);
            if (version !== conversionVersion) return;
            const timestamp = Date.parse(`${data.date}T00:00:00Z`);
            const formattedDate = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(timestamp);
            showOutput('convertResult', measure(input * data.rate, quote), `${measure(1, base)} = ${measure(data.rate, quote)}\n${message('rateAsOf', formattedDate)}`);
        } catch {
            if (version !== conversionVersion) return;
            showOutput('convertResult', null, message('rateError'));
            retryRate.hidden = false;
        }
    }

    function invalidateBatch(notify = true) {
        const hadResults = batchData || byId('runBatch').disabled;
        batchVersion++;
        batchData = undefined;
        byId('runBatch').disabled = false;
        batchExport.disabled = true;
        byId('batchResults').hidden = true;
        byId('batchStatus').textContent = notify && hadResults ? message('batchChanged') : '';
    }

    function batchTableData(rawNumbers = false) {
        return {
            headers: [message('batchFrom', unitLabel(batchData.base)), message('batchTo', unitLabel(batchData.quote))],
            rows: batchData.rows.map(([entry, input, output]) => [
                rawNumbers && Number.isFinite(input) ? input : entry,
                Number.isFinite(output) ? (rawNumbers ? output : number(output)) : message('invalidNumber')
            ])
        };
    }

    function renderBatch() {
        if (!batchData) return;
        const { rows, rate } = batchData;
        const valid = rows.filter(([, , value]) => Number.isFinite(value)).length;
        renderTable(byId('batchResults'), batchTableData());
        byId('batchResults').hidden = false;
        batchExport.disabled = false;
        const summary = [message('batchCount', number(valid))];
        if (valid !== rows.length) summary.push(message('batchErrors', number(rows.length - valid)));
        if (rate) summary.push(message('rateAsOf', date(Date.parse(`${rate.date}T00:00:00Z`))));
        byId('batchStatus').textContent = summary.join(' ');
    }

    async function runBatch() {
        invalidateBatch(false);
        const version = batchVersion;
        const status = byId('batchStatus');
        const entries = batchValues.value.split(/[\n\r;\t]+/).map(value => value.trim()).filter(Boolean);
        if (!entries.length || entries.length > 1000) {
            status.textContent = message(entries.length ? 'batchLimit' : 'batchEmpty');
            return;
        }

        const currentCategory = selection.convert;
        const base = from.value;
        const quote = to.value;
        let rate;
        if (currentCategory === 'currency' && base !== quote) {
            if (!rateDate.validity.valid) {
                status.textContent = message('rateError');
                return;
            }
            byId('runBatch').disabled = true;
            status.textContent = message('rateLoading');
            try {
                rate = await fetchRate(base, quote, rateDate.value);
            } catch {
                if (version === batchVersion) status.textContent = message('rateError');
                return;
            } finally {
                if (version === batchVersion) byId('runBatch').disabled = false;
            }
        }

        if (version !== batchVersion) return;
        const rows = entries.map(entry => {
            const input = parseDecimal(entry);
            const output = Number.isFinite(input) ? (rate ? input * rate.rate : convertUnit(currentCategory, input, base, quote)) : NaN;
            return [entry, input, output];
        });
        batchData = { base, quote, rows, rate };
        renderBatch();
    }

    function currentTool(view) {
        const key = selection[view];
        const id = `${view}:${key}`;
        return { id, ...toolById.get(id) };
    }

    function renderWorkspaceHeading(view) {
        const tool = currentTool(view);
        const label = document.querySelector(`[data-group-label="${view}"]`);
        label.dataset.group = tool.group;
        label.querySelector('use').setAttribute('href', `#icon-${groupIcons[tool.group]}`);
        label.querySelector('span').textContent = message(tool.group);
        byId(view === 'convert' ? 'convertHeading' : 'calculateHeading').textContent = localized(tool.title);
    }

    function renderFavoriteButtons() {
        document.querySelectorAll('[data-favorite]').forEach(button => {
            const { id, title } = currentTool(button.dataset.favorite);
            if (!title) return;
            const saved = favorites.has(id);
            const description = message(saved ? 'favoriteRemove' : 'favoriteAdd', localized(title));
            button.setAttribute('aria-pressed', String(saved));
            button.setAttribute('aria-label', description);
            button.title = description;
        });
    }

    function renderDirectory() {
        const normalize = value => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i');
        const query = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
        const favoritesOnly = favoritesToggle.getAttribute('aria-pressed') === 'true';
        const matches = byId('toolMatches');
        const list = byId('toolMatchList');
        const groups = byId('toolGroups');
        const active = currentTool(activeView);
        matches.hidden = !query.length && !favoritesOnly;
        groups.hidden = !matches.hidden;

        function toolItem({ view, key, group, title }, showIcon) {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'tool-link';
            button.dataset.toolKey = key;
            if (showIcon) {
                const groupIcon = icon(groupIcons[group]);
                groupIcon.dataset.group = group;
                button.append(groupIcon);
            }
            const text = document.createElement('span');
            text.textContent = localized(title);
            button.append(text);
            if (`${view}:${key}` === active.id) button.setAttribute('aria-current', 'true');
            if (favorites.has(`${view}:${key}`)) {
                const star = icon('star');
                star.classList.add('tool-link-star');
                button.append(star);
            }
            button.addEventListener('click', () => {
                search.value = '';
                openTool(view, key);
            });
            item.append(button);
            return item;
        }

        if (matches.hidden) {
            const groupKeys = activeView === 'convert' ? Object.keys(converterGroups) : calculatorGroups;
            groups.replaceChildren(...groupKeys.map(group => {
                const groupTools = catalog.filter(tool => tool.view === activeView && tool.group === group);
                const block = document.createElement('details');
                block.className = 'tool-group';
                block.dataset.group = group;
                block.setAttribute('name', 'tool-sidebar-groups');
                const summary = document.createElement('summary');
                const chevron = icon('chevron');
                chevron.classList.add('disclosure-icon');
                summary.append(icon(groupIcons[group]), message(group), chevron);
                const items = document.createElement('ul');
                items.className = 'tool-link-list';
                items.replaceChildren(...groupTools.map(tool => toolItem(tool, false)));
                block.append(summary, items);
                block.open = openGroups[activeView] === group;
                summary.addEventListener('click', () => {
                    if (block.open) {
                        openGroups[activeView] = null;
                    } else {
                        openGroups[activeView] = group;
                        groups.querySelectorAll('.tool-group[open]').forEach(sibling => { sibling.open = false; });
                    }
                });
                return block;
            }));
            return;
        }

        const results = catalog.filter(({ view, key, title, group, keywords }) => {
            const searchable = normalize([...title, ...toolText[group], ...keywords].join(' '));
            return (!favoritesOnly || favorites.has(`${view}:${key}`)) && query.every(word => searchable.includes(word));
        });
        byId('toolMatchStatus').textContent = results.length ? message('matchCount', number(results.length)) : message(favoritesOnly && !query.length ? 'noFavorites' : 'noMatches');
        list.replaceChildren(...results.map(tool => toolItem(tool, true)));
    }

    function renderCalculator() {
        const kind = selection.calculate;
        const model = calculators[kind];
        const saved = calculatorValues.get(kind) ?? {};
        const controls = model.fields.map(key => {
            const [,, initial, minimum, , , integer] = calculatorFields[key];
            const row = document.createElement('div');
            row.className = 'tool-field';
            const label = document.createElement('label');
            label.htmlFor = `field-${key}`;
            label.textContent = localized(calculatorFields[key]);
            const options = typeof minimum === 'object' ? minimum : null;
            const input = document.createElement(options ? 'select' : minimum === 'multiline' ? 'textarea' : 'input');
            input.className = 'tool-control';
            input.id = label.htmlFor;
            if (options) {
                input.append(...Object.entries(options).map(([value, labels]) => new Option(localized(labels), value)));
            } else if (input instanceof HTMLTextAreaElement) {
                input.rows = 4;
                input.spellcheck = false;
            } else {
                input.type = minimum === 'date' || minimum === 'datetime-local' ? minimum : 'text';
            }
            if (input.type === 'text') {
                input.inputMode = minimum === 'string' ? 'text' : integer ? 'numeric' : 'decimal';
                input.autocomplete = 'off';
                input.spellcheck = false;
            }
            const fallback = typeof initial === 'function' ? initial() : initial;
            input.value = saved[key] ?? (typeof fallback === 'number' && language === 'tr' ? String(fallback).replace('.', ',') : fallback);
            input.addEventListener(options ? 'change' : 'input', () => {
                saved[key] = input.value;
                calculatorValues.set(kind, saved);
                updateCalculation();
            });
            row.append(label, input);
            return row;
        });
        fields.replaceChildren(...controls);
        if (kind === 'download') {
            const presets = document.createElement('datalist');
            presets.id = 'downloadSpeeds';
            for (const speed of [4, 8, 16, 24, 35, 50, 75, 100, 200, 500, 1000]) presets.append(new Option(String(speed)));
            byId('field-downloadRate').setAttribute('list', presets.id);
            fields.append(presets);
        }
        updateCalculation();
    }

    function updateCalculation() {
        const model = calculators[selection.calculate];
        let missing = false;
        let invalid = false;
        const values = model.fields.map(key => {
            const [,,, minimum, exclusive, maximum, integer] = calculatorFields[key];
            const input = byId(`field-${key}`);
            const isDate = minimum === 'date' || minimum === 'datetime-local';
            const isText = minimum === 'string' || minimum === 'multiline' || typeof minimum === 'object';
            const value = isDate ? input.valueAsNumber : isText ? input.value.trim() : parseDecimal(input.value);
            const empty = !input.value.trim() && !input.validity.badInput;
            const outOfRange = !isText && (!Number.isFinite(value) || (exclusive ? value <= minimum : value < minimum)
                || value > maximum || (integer && !Number.isSafeInteger(value)));
            input.setAttribute('aria-invalid', String(!empty && outOfRange));
            missing ||= empty;
            invalid ||= !empty && outOfRange;
            return value;
        });
        if (invalid || missing) {
            showOutput('calculatorResult', null, invalid ? message('invalidNumber') : '');
            renderResultExtras();
            return;
        }

        const [result, detail, extras] = model.run(values, { number, measure, percent, duration, message, money, date, localized, parseDecimal });
        showOutput('calculatorResult', result, detail);
        renderResultExtras(extras);
    }

    function translate(nextLanguage) {
        language = nextLanguage;
        locale = language === 'tr' ? 'tr-TR' : 'en-US';
        numberFormat = new Intl.NumberFormat(locale, { maximumSignificantDigits: 8 });
        scientificFormat = new Intl.NumberFormat(locale, { notation: 'scientific', maximumSignificantDigits: 8 });
        percentFormat = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 4 });
        currencyNames = new Intl.DisplayNames(locale, { type: 'currency' });

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            if (toolText[key]) element.textContent = message(key);
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(element => element.setAttribute('aria-label', message(element.dataset.i18nAria)));
        search.placeholder = message('toolSearch');

        renderWorkspaceHeading('convert');
        renderWorkspaceHeading('calculate');
        renderUnitOptions();
        renderCalculator();
        updateConversion();
        renderFavoriteButtons();
        renderDirectory();
        renderBatch();
    }

    function rememberUnits() {
        unitSelections.set(selection.convert, [from.value, to.value]);
        invalidateBatch();
        updateConversion();
    }

    document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
    document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
        const id = button.dataset.copy;
        const value = byId(id).textContent;
        const status = document.querySelector(`[data-copy-status="${id}"]`);
        let feedback = 'copied';
        try {
            await navigator.clipboard.writeText(value);
        } catch {
            feedback = 'copyFailed';
        }
        if (byId(id).textContent === value) status.textContent = message(feedback);
    }));
    amount.addEventListener('input', updateConversion);
    from.addEventListener('change', rememberUnits);
    to.addEventListener('change', rememberUnits);
    byId('swapUnits').addEventListener('click', () => {
        [from.value, to.value] = [to.value, from.value];
        rememberUnits();
    });
    const now = new Date();
    rateDate.max = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    rateDate.addEventListener('change', () => {
        invalidateBatch();
        updateConversion();
    });
    retryRate.addEventListener('click', updateConversion);
    directoryToggle.addEventListener('click', () => {
        const expanded = directoryToggle.getAttribute('aria-expanded') === 'true';
        directoryToggle.setAttribute('aria-expanded', String(!expanded));
    });
    search.addEventListener('input', renderDirectory);
    search.addEventListener('keydown', event => {
        if (event.key === 'Escape' && search.value) {
            search.value = '';
            renderDirectory();
        }
        if (event.key === 'Enter' && !byId('toolMatches').hidden) byId('toolMatchList').querySelector('button')?.click();
    });
    favoritesToggle.addEventListener('click', () => {
        const pressed = favoritesToggle.getAttribute('aria-pressed') === 'true';
        favoritesToggle.setAttribute('aria-pressed', String(!pressed));
        renderDirectory();
    });
    document.querySelectorAll('[data-favorite]').forEach(button => button.addEventListener('click', () => {
        const { id } = currentTool(button.dataset.favorite);
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        try {
            localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
        } catch {
            // The current session retains the selection even if storage is full or disabled.
        }
        renderFavoriteButtons();
        renderDirectory();
    }));
    batchValues.addEventListener('input', () => invalidateBatch());
    byId('runBatch').addEventListener('click', runBatch);
    batchExport.addEventListener('click', () => {
        if (batchData) exportCsv(batchTableData(true), 'unit-conversions');
    });
    byId('exportScenario').addEventListener('click', () => exportCsv(scenarioData, selection.calculate));
    document.addEventListener('tool-language-change', event => translate(event.detail));
})();
