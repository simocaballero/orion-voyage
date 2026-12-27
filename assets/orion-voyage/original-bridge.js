(() => {
    'use strict';

    // Bind the original site's controls to Orion's existing catalog and forms.
    // The original template and CSS remain the only source of page markup and design.
    const live = JSON.parse(document.getElementById('orion-dashboard-data').textContent);
    const agencyContent = document.querySelector('#main [data-agency-service]');
    const pageTitle = document.title;
    const footerHomeUrl = new URL(live.config.base + '/index.html', location.href);
    if (live.lang !== 'fr') footerHomeUrl.searchParams.set('lang', live.lang);
    footerHomeUrl.hash = 'top';
    state.lang = live.lang;
    if (state.lang !== 'fr') {
        const root = document.body;
        new MutationObserver(() => orionTranslate(root)).observe(root, {
            childList:true, characterData:true, subtree:true, attributes:true,
            attributeFilter:['placeholder','aria-label','title','alt','data-open-label','data-close-label'],
        });
    }
    const apiUrl = action => live.config.api + '?action=' + action + '&lang=' + state.lang;
    const nativeHelp = helpModal;
    helpModal = function () {
        nativeHelp();
        applyOrionBrand(document.getElementById('modal'));
        const phoneHint = document.querySelector('#modal [data-action="call"] small');
        if (phoneHint) phoneHint.textContent = live.config.phone || 'Via le formulaire';
        if (!live.preview) document.querySelector('#modal .modal-actions').insertAdjacentHTML('afterbegin',
            '<button type="button" class="btn" data-open-orion-assistant>Discuter avec Orion →</button>');
    };
    const openWhatsApp = wa;
    wa = function (message) {
        openWhatsApp(message);
        if (!config.whatsapp) {
            for (const paragraph of document.querySelectorAll('#modal p')) {
                if (paragraph.textContent.includes('prototype')) {
                    paragraph.textContent = 'Votre demande peut être envoyée via le formulaire de contact.';
                } else if (paragraph.textContent.includes('configuré')) {
                    paragraph.textContent = 'Le chat WhatsApp est momentanément indisponible.';
                }
            }
        }
    };
    const bindPublicContent = orionPublicContent(live);
    config.instagram=live.config.instagram || '';
    const customerWorkflow = orionClientWorkflow(live, () => render(), id => trips.find(trip => trip.id === id)?.record?.id || id);
    let quoteTimer;
    const originalTrips = new Map(trips.map(trip => [trip.id, { ...trip }]));
    const displayOrder = [...ohTripIds];
    const bySlug = new Map();
    const usedIds = new Set();
    const nameKey = value => value.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '');
    const staticNames = new Map([...originalTrips.values()].map(trip => [nameKey(trip.name), trip]));
    let wantedDate = live.filters.date || '';
    let travelers = live.filters.people || 1;
    let chosen = { slug: live.slug, city: live.filters.city || '', date: wantedDate, id: live.filters.departure, key: '' };
    let busy = false;
    let requestKey = live.requestKey;
    const caption = 'À confirmer';
    const locale = { fr:'fr-FR', ar:'ar-MA', en:'en-GB' }[live.lang];
    const currency = { fr:'DH', ar:'درهم', en:'MAD' }[live.lang];
    const bookingMoney = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const formatBookingAmount = cents => bookingMoney.format(cents / 100) + ' ' + currency;

    function checkedImage(value) {
        if (!value) return '';
        try {
            const url = new URL(value, location.href);
            if (location.protocol==='file:' && url.href.startsWith(live.config.base+'/')) return url.href;
            if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return '';
            return url.href.replace(/['"()<>]/g, character => '%' + character.charCodeAt(0).toString(16));
        } catch {
            return '';
        }
    }

    function matchSource(record) {
        const match = /\/orionvoyage-([a-z]+)-[a-f0-9]+\.(?:jpg|png|webp)(?:$|\?)/i.exec(record.photo);
        return originalTrips.get(match?.[1]) || staticNames.get(nameKey(record.sourceName));
    }

    const catalog = live.trips.map(record => {
        const original = matchSource(record);
        const id = original && !usedIds.has(original.id) ? original.id : 'live-' + record.id.replace(/[^a-z0-9-]/gi, '');
        usedIds.add(id);
        const assetKey = 'dashboard_' + id;
        const url = checkedImage(record.photo);
        if (url) A[assetKey] = url;
        const slots = record.departures.flatMap(departure => departure.pickups.length
            ? departure.pickups.map(point => ({ ...departure, city: point.city, cityLabel: point.cityLabel, pickup: point.point, key: point.key, meetingTime: point.time, mapUrl: point.map }))
            : [{ ...departure, key: '' }]);
        const cities = [...new Set(slots.map(slot => slot.cityLabel).filter(Boolean))];
        const tags = record.details.experiences.map(id=>live.experiences.find(item=>item.id===id)).filter(Boolean);
        const types = tags.map(item=>item.name);
        const trip = {
            id, name:record.name, region:record.details.region || 'Maroc',
            regionKey:record.details.regionKey || 'Maroc',
            type:types[0] || 'Voyage organisé', types, experiences:tags.map(item=>item.id),
            photo:url ? assetKey : 'landscape',
            city: cities.map(esc).join(' / '), days: record.days, price: record.price ?? NaN,
            record, slots,
        };
        rDescriptions[id] = esc(record.desc.split(/\n\s*\n/)[0]) || (live.lang === 'fr' ? rDescriptions[id] : '') || '';
        bySlug.set(record.id, trip);
        return trip;
    });

    // Keep the original carousel order while making newly published trips available.
    const sortedCatalog = [...catalog].sort((a, b) => {
        const rank = trip => displayOrder.includes(trip.id) ? displayOrder.indexOf(trip.id) : Number.MAX_SAFE_INTEGER;
        return rank(a) - rank(b);
    });
    trips.splice(0, trips.length, ...catalog.sort((a, b) => {
        const position = trip => originalTrips.has(trip.id) ? [...originalTrips.keys()].indexOf(trip.id) : Number.MAX_SAFE_INTEGER;
        return position(a) - position(b);
    }));
    const upcoming = sortedCatalog.map(trip=>({
        id:trip.id, next:trip.slots.filter(slot=>slot.places>0).map(slot=>slot.date).sort()[0],
    })).filter(trip=>trip.next).sort((a,b)=>a.next.localeCompare(b.next));
    const undated = sortedCatalog.filter(trip => !trip.slots.length).slice(0, Math.max(0, 4 - upcoming.length));
    ohTripIds.splice(0, ohTripIds.length, ...[...upcoming, ...undated].map(trip => trip.id));
    const demoDestinations = [...dest];
    dest.splice(0,dest.length);
    for (const place of live.destinations) {
        if (dest.some(item => item.id === place.id)) continue;
        const id = /^[-a-z0-9]+$/i.test(place.id) ? place.id : '';
        if (!id) continue;
        const address = checkedImage(place.photo);
        const asset = 'destination_' + id;
        if (address) A[asset] = address;
        // Destination summaries are interpolated directly by some original templates.
        const originalPlace = demoDestinations.find(item=>nameKey(item.name)===nameKey(place.name));
        const linkedTrip = catalog.find(item=>item.record.destinationSlug===id ||
            (!!place.destinationKey && item.record.destinationKey===place.destinationKey));
        dest.push({ id, name: place.name, desc: place.desc, region: linkedTrip?.region || originalPlace?.region || 'Maroc',
            destinationKey:place.destinationKey, photo: address ? asset : originalPlace?.photo || 'landscape' });
    }
    const officialWa = /^\s*https:\/\/wa\.me\/(\d{8,15})(?:\?|$)/.exec(live.config.whatsapp || '');
    config.whatsapp = officialWa?.[1] || '';
    config.email = live.config.email || '';

    const routes = new Set([
        'home','trips','trip','destinations','destination','experiences','experience','blog','article',
        'story','faq','question','contact','whatsapp','reserve','legal','privacy','login'
    ]);
    const originalRoute = route;
    const renderOriginal = render;
    const listingOriginal = listing;
    const carouselOriginal = ohCards;
    const reserveOriginal = reserve;
    const summaryOriginal = summaryCard;
    const currentTrip = () => trips.find(trip => trip.id === state.id) || bySlug.get(state.id);
    const sameCity = (a, b) => a.toLocaleLowerCase('fr') === b.toLocaleLowerCase('fr');
    const cityList = rows => [...new Map(rows.filter(row => row.city)
        .map(row => [row.city.toLocaleLowerCase('fr'), row.city])).values()];
    const cityLabels = new Map(trips.flatMap(trip => trip.slots).map(row => [row.city.toLocaleLowerCase('fr'), row.cityLabel]));
    const cityLabel = (city, rows = []) => {
        const label = rows.find(row => sameCity(row.city, city))?.cityLabel || cityLabels.get(city.toLocaleLowerCase('fr')) || caption;
        return live.lang === 'fr' ? label.charAt(0).toLocaleUpperCase('fr') + label.slice(1) : label;
    };
    const allCities = () => cityList(trips.flatMap(trip => trip.slots));
    const actualDepartures = (trip, city = '') => trip.slots.filter(row => !city || sameCity(row.city, city));

    function bestDeparture(trip, city = '', date = '') {
        const rows = actualDepartures(trip, city);
        const matchingDate = rows.filter(row => row.date === date);
        const candidates = matchingDate.length ? matchingDate : rows;
        return candidates.find(row => row.id === chosen.id && (!chosen.key || row.key === chosen.key))
            || candidates.find(row => row.places >= travelers) || candidates[0];
    }

    ohCards = function () {
        if (!ohTripIds.length) return '<p>Les prochains voyages seront annoncés ici.</p>';
        const cards = document.createElement('template');
        cards.innerHTML = carouselOriginal();
        [...cards.content.children].slice(ohTripIds.length).forEach(card=>card.remove());
        return cards.innerHTML;
    };

    reserve = function () {
        if (!trips.length) return '<div class="wrap section"><p>Aucun voyage disponible pour le moment.</p></div>';
        const id = state.id;
        if (!currentTrip()) state.id = trips[0].id;
        try {
            return reserveOriginal();
        } finally {
            state.id = id;
        }
    };

    summaryCard = function (trip) {
        const summary = document.createElement('template');
        summary.innerHTML = summaryOriginal(trip);
        const price = summary.content.querySelector('.notice');
        price.innerHTML=ic('star')+' <b></b>';
        price.querySelector('b').textContent=trip.record.price === null ? orionText('Tarif : à confirmer')
            : formatBookingAmount(Math.round(trip.record.price*100))+localCopy(' par adulte',' لكل راشد',' per adult');
        price.insertAdjacentHTML('afterend', `
            <div class="notice" data-cancellation-policy>
                <strong>Politique d’annulation</strong><br>
                ${esc(live.policy.cancel)}
            </div>
            <div class="notice">
                <strong data-deposit-title></strong>
                <div data-deposit-note></div>
                <dl class="orion-deposit-breakdown" data-deposit-estimate aria-live="polite" hidden>
                    <div><dt>Total estimé</dt><dd data-estimate="total"></dd></div>
                    <div><dt>Acompte demandé</dt><dd data-estimate="deposit"></dd></div>
                    <div><dt>Solde après acompte</dt><dd data-estimate="remaining"></dd></div>
                </dl>
            </div>`);
        return summary.innerHTML;
    };

    listing = function () {
        const original = [...trips];
        const requestedCity = state.city;
        const filtered = original.filter(trip => {
            const rows = actualDepartures(trip, requestedCity);
            if (!requestedCity && !wantedDate && travelers === 1) return true;
            if (!trip.record.departures.length && !requestedCity && !wantedDate) return trip.record.capacity >= travelers;
            return rows.some(row => (!wantedDate || row.date === wantedDate) && row.places >= travelers);
        });
        trips.splice(0, trips.length, ...filtered);
        state.city = '';
        try {
            return listingOriginal();
        } finally {
            trips.splice(0, trips.length, ...original);
            state.city = requestedCity;
        }
    };

    function setOptions(select, values, selected, placeholder) {
        if (!select) return;
        select.replaceChildren(new Option(placeholder, ''), ...values.map(value => new Option(cityLabel(value), value)));
        select.value = values.find(value => sameCity(value, selected)) || '';
    }

    function textAfterIcon(element, text) {
        if (!element) return;
        const icon = element.querySelector('svg');
        element.replaceChildren(...(icon ? [icon, document.createTextNode(' ')] : []), document.createTextNode(text));
    }

    function actualPrice(element, price) {
        if (!element) return;
        const small = element.querySelector('small');
        const display = price === null ? 'Tarif à confirmer' : price.toLocaleString(locale) + ' ' + currency;
        element.replaceChildren(...(small ? [small] : []), document.createTextNode(display));
    }

    function bindTripPrice(panel, price) {
        const display = panel.querySelector('.price');
        display.classList.add('orion-trip-price');
        const amount = document.createElement('strong');
        amount.textContent = price === null ? 'Tarif à confirmer' : price.toLocaleString(locale) + ' ' + (live.lang === 'fr' ? 'Dhs' : currency);
        const unit = document.createElement('small');
        unit.textContent = 'par personne';
        display.replaceChildren(...(price === null ? [amount] : [amount, unit]));
    }

    function tripDateField(panel, dates, selected) {
        if (!dates.length) return null;
        const line = panel.querySelector('p');
        const label = line.previousElementSibling;
        const formatter = new Intl.DateTimeFormat(locale, {
            weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC',
        });
        const date = document.createElement('select');
        date.id = 'detailDate';
        date.replaceChildren(...dates.map(value =>
            new Option(formatter.format(new Date(value + 'T00:00:00Z')), value)));
        date.value = dates.includes(selected) ? selected : dates[0];
        label.htmlFor = date.id;
        line.classList.add('orion-trip-date');
        line.innerHTML = ic('cal');
        line.append(date);
        return date;
    }

    function pickupField(after, id) {
        let field = document.getElementById(id);
        if (field) return field;
        const group = document.createElement('div');
        const label = document.createElement('label');
        label.htmlFor = id;
        label.textContent = 'Point de rendez-vous';
        field = document.createElement('select');
        field.id = id;
        field.name = 'pickup_key';
        field.className = 'control';
        group.className = 'orion-pickup-field';
        const selectedText = document.createElement('span');
        selectedText.className = 'orion-pickup-text';
        selectedText.setAttribute('aria-hidden', 'true');
        group.append(label, field, selectedText);
        after.after(group);
        return field;
    }

    function fillPickupField(field, points, selected) {
        const choices = points.filter(point => point.key !== '');
        field.parentElement.hidden = !choices.length;
        field.disabled = !choices.length;
        field.required = choices.length > 0;
        field.replaceChildren(...choices.map(point => new Option([point.meetingTime,point.pickup || point.cityLabel || caption].filter(Boolean).join(' · '),point.key)));
        if (choices.some(point => point.key === selected)) field.value = selected;
        let map=field.parentElement.querySelector('.orion-pickup-map');
        if (!map) {
            map=document.createElement('a');
            map.className='orion-pickup-map';
            map.textContent=orionText('Voir la carte');
            map.target='_blank';map.rel='noopener noreferrer';
            field.after(map);
        }
        field.onchange=()=>{
            field.parentElement.querySelector('.orion-pickup-text').textContent = field.selectedOptions[0]?.text || '';
            const url=choices.find(item=>item.key===field.value)?.mapUrl;
            map.hidden=!url || !url.startsWith('https://');
            if (!map.hidden) map.href=url;
            else map.removeAttribute('href');
        };
        field.onchange();
    }

    function finishPage() {
        // Keep the PHP page title on direct loads, including localized detail pages.
        const heading = document.querySelector('#main h1')?.textContent.trim();
        document.title = state.route === 'trip' && currentTrip() ? currentTrip().record.name + (live.lang === 'ar' ? ' — أوريون فوياج' : ' — Orion Voyage')
            : state.route === live.route && !location.hash.includes('/') ? pageTitle
            : heading ? orionText(heading) + (live.lang === 'ar' ? ' — أوريون فوياج' : ' — Orion Voyage') : pageTitle;

        if (!config.videoUrl) {
            for (const button of document.querySelectorAll('#main [data-action="video"]')) {
                if (button.classList.contains('oh-story-pic')) {
                    const photo=document.createElement('div');
                    photo.className=button.className;
                    photo.style.cssText=button.style.cssText;
                    photo.style.cursor='default';
                    button.replaceWith(photo);
                } else button.remove();
            }
        }
        if (!live.config.instagram) {
            document.querySelector('#main .oh-insta')?.remove();
            document.querySelectorAll('.socials a[aria-label="Instagram"][href=""]').forEach(link => link.remove());
        }
        if (!live.config.newsletter) {
            for (const form of document.querySelectorAll('[data-form="newsletter"]')) {
                const section=form.parentElement;
                if (section.matches('main,footer,body') || section.querySelector('nav,article')) form.remove();
                else section.remove();
            }
        }
        const filters = document.querySelector('.r-filters');
        if (filters && !filters.querySelector('details') && matchMedia('(max-width:760px)').matches) {
            const details=document.createElement('details');
            const summary=document.createElement('summary');
            const title=filters.querySelector('h3');
            summary.append(...title.childNodes);
            details.append(summary,filters.querySelector('form'));
            filters.replaceChildren(details);
        }
        const panel=document.querySelector('.detail-side .panel');
        const overview=document.querySelector('.detail-main section');
        if (panel && overview && !overview.querySelector('.orion-book-jump')) {
            const jump=document.createElement('button');
            jump.type='button'; jump.className='btn orion-book-jump';
            jump.textContent=currentTrip()?.slots.length ? orionText('Voir les dates et réserver') : nextDateLabel();
            jump.onclick=()=>{panel.tabIndex=-1;panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'});};
            overview.prepend(jump);
        }
        document.body.classList.toggle('orion-form-open',['reserve','question','contact','groups','tailored'].includes(state.route));
        const form=document.querySelector('[data-form="reserve"]');
        if (form && !form.querySelector('.orion-hold-info')) {
            const note=document.createElement('p');
            note.className='orion-hold-info wide';
            note.textContent=live.policy.hold;
        const deadline=document.createElement('p');
            deadline.className='orion-refund-info wide';
            deadline.hidden=true;
            deadline.setAttribute('role','status');
            deadline.textContent=live.policy.late;
        form.querySelector('#rRequestNotice')?.after(note,deadline);
            updateDepositEstimate(form);
        }
    }

    function localCopy(fr,ar,en) {
        return ({fr,ar,en})[live.lang] || fr;
    }

    function bindCardValues() {
        document.querySelectorAll('[data-oh-slide],[data-oh-dot]').forEach(button => {
            button.hidden = ohTripIds.length <= 4;
            if (button.hidden) button.style.setProperty('display','none','important');
            else button.style.removeProperty('display');
        });
        document.querySelectorAll('.oh-card, .r-trip').forEach(card => {
            const link = card.querySelector('a[href^="#trip/"]');
            const trip = link && trips.find(item => item.id === link.getAttribute('href').slice(6));
            if (!trip) return;
            const next = bestDeparture(trip, state.city || '', wantedDate);
            const details = card.querySelector('.oh-card-info a p, .trip-meta span:first-child');
            if (next) textAfterIcon(details, next.label);
            const city = card.querySelector('.trip-meta span:nth-child(2)');
            if (city) textAfterIcon(city, next?.cityLabel || trip.record.destination || caption);
            actualPrice(card.querySelector('.price'), trip.record.price);
        });
        const feature = document.querySelector('.oh-feature');
        if (!feature) return;
        const featured = live.content.home?.featured;
        const eligible = item => item?.record.program.length >= item?.record.days &&
            item.record.price != null && item.record.included && item.record.excluded &&
            item.slots.some(slot=>slot.places>0 && slot.key);
        const selected = bySlug.get(featured);
        const trip = eligible(selected) ? selected : sortedCatalog.find(eligible);
        if (!trip) { feature.remove(); return; }
        const link = feature.querySelector('a.btn');
        if (trip) {
            feature.querySelector('h2').textContent = trip.name;
            const intro=trip.record.desc.split(/\n/)[0].trim();
            const next=trip.slots.find(slot=>slot.places>0 && slot.key);
            const stops=[...new Set(trip.slots.filter(s=>s.date===next.date && s.places>0 && s.key).map(s=>s.cityLabel).filter(Boolean))];
            const from=stops.length ? localCopy('Départ de ','الانطلاق من ','Leaving from ')+stops.join(live.lang==='ar'?'، ':' · ') : '';
            const summary=feature.querySelector('p');
            summary.textContent = intro && intro.length<=110 ? intro : from;
            summary.hidden = !summary.textContent;
            const meta=feature.querySelectorAll('.oh-feature-meta span');
            ['clock','cal','star'].forEach((name,i)=>{if(meta[i]) meta[i].innerHTML=ic(name);});
            textAfterIcon(meta[0],trip.record.days + (trip.record.days===1 ? localCopy(' jour',' يوم',' day') : localCopy(' jours',' أيام',' days')));
            textAfterIcon(meta[1],next.label);
            textAfterIcon(meta[2],trip.record.price.toLocaleString(locale)+' '+currency+localCopy(' / personne',' للفرد',' / person'));
            link.href = '#trip/' + trip.id;
            if (A[trip.photo]) feature.style.setProperty('--feature', 'url("' + A[trip.photo] + '")');
        } else {
            feature.querySelector('h2').textContent = 'Le prochain voyage';
            feature.querySelector('p').textContent = 'Découvrez les voyages publiés prochainement.';
            link.href = '#trips';
        }
    }

    function bindCatalogLinks() {
        for (const link of document.querySelectorAll('a[href^="#trip/"], a[href^="#destination/"]')) {
            const [section, id] = link.getAttribute('href').slice(1).split('/');
            const slug = section === 'trip' ? trips.find(item=>item.id===id)?.record.id : id;
            if (!slug) continue;
            const url = new URL(live.config.base + '/index.html');
            url.hash = section + '/' + encodeURIComponent(slug);
            if (state.lang !== 'fr') url.searchParams.set('lang',state.lang);
            link.href = url.href;
        }
    }

    function bindTrip() {
        const trip = currentTrip();
        const panel = document.querySelector('.detail-side .panel');
        if (!trip || !panel) return;
        const city = panel.querySelector('#detailCity');
        if (chosen.slug !== trip.record.id) {
            chosen = { slug: trip.record.id, city: state.city || '', date: wantedDate, id: null, key: '' };
        }
        const preferred = bestDeparture(trip, chosen.city, chosen.date);
        const dates = [...new Set(trip.slots.map(slot => slot.date))].sort();
        const date = tripDateField(panel, dates, chosen.date || preferred?.date);
        const pickup = pickupField(city, 'detailPickup');
        const selectedDateRows = () => trip.slots.filter(slot => slot.date === date?.value);
        const reserveLink = panel.querySelector('a[href^="#reserve"]');
        const reserveLabel = reserveLink?.textContent;
        const selectPickup = () => {
            const rows = selectedDateRows().filter(row => sameCity(row.city, city.value));
            fillPickupField(pickup, rows, chosen.key);
            const slot = rows.find(row => row.key === pickup.value) || rows[0];
            chosen = { slug: trip.record.id, city: city.value, date: date?.value || '', id: slot?.id || null, key: slot?.key || '' };
            if (reserveLink) reserveLink.textContent = !trip.slots.length ? nextDateLabel() : trip.record.price === null ? 'Demander le tarif'
                : slot && slot.places < travelers && slot.capacity >= travelers ? 'Rejoindre la liste d’attente' : reserveLabel;
        };
        const selectDate = () => {
            const cities = cityList(selectedDateRows());
            const preferredCity = cities.find(value => sameCity(value, chosen.city)) || cities[0];
            city.replaceChildren(...(cities.length ? cities.map(value => new Option(cityLabel(value, selectedDateRows()), value)) : [new Option(caption, '')]));
            if (preferredCity) city.value = preferredCity;
            city.disabled = !cities.length;
            selectPickup();
        };
        date?.addEventListener('change', selectDate);
        city.addEventListener('change', selectPickup);
        pickup.addEventListener('change', () => {
            chosen.key = pickup.value;
        });
        selectDate();
        bindTripPrice(panel, trip.record.price);

        const description = document.querySelector('.detail-main section p');
        if (description && trip.record.desc) {
            description.textContent = trip.record.desc.replace(
                /\r?\n\s*\r?\n(?:Région|Region|المنطقة)\s*:\s*[^\n·]+\s*·\s*(?:Expérience|Experience|التجربة)\s*:\s*[^\n]+\s*$/u, ''
            ).trim();
        }
        const rows = [...document.querySelectorAll('.timeline .day')];
        const program = new Map(trip.record.program.map(day => [day.number, day]));
        rows.forEach((row, index) => {
            const day = program.get(index + 1);
            if (!day && trip.id !== 'bin') return;
            if (day?.title) row.querySelector('h3').textContent = day.title;
            if (day?.desc) row.querySelector('p').textContent = day.desc;
            if (!day) row.querySelector('p').textContent = 'Programme détaillé à confirmer avec notre équipe.';
        });
        const sections = document.querySelectorAll('.detail-main .split .checklist');
        [trip.record.included, trip.record.excluded].forEach((text, index) => {
            const list = sections[index];
            if (!list) return;
            const entries = (text || 'À confirmer selon le programme.').split(/\r?\n/).map(line => line.trim().replace(/^[-•]\s*/, '')).filter(Boolean);
            list.replaceChildren(...entries.map(value => {
                const item = document.createElement('li');
                item.textContent = value;
                return item;
            }));
        });
    }

    function syncReservation(form, changed = '') {
        const trip = trips.find(item => item.id === form.elements.trip.value);
        if (!trip) return;
        const date = form.elements.date;
        const dates = trip.record.departures;
        const current = form.querySelector('input[name="city"]:checked')?.value || '';
        const matches = chosen.slug === trip.record.id;
        const preference = matches ? chosen.city : '';
        if (changed === 'trip' || !changed) {
            const preferredDate = matches ? (dates.find(row => row.id === chosen.id)?.date || chosen.date) : '';
            date.value = dates.length === 1 ? dates[0].date : (dates.some(row => row.date === preferredDate) ? preferredDate : '');
            orionDeparturePicker(form.querySelector('[data-reservation-dates]'), dates.map(row => ({
                value:row.date, date:row.date, places:row.places, price:trip.record.price,
            })), date.value, value => {
                date.value = value;
                syncReservation(form, 'date');
            });
        }
        const available = trip.slots.filter(row => row.date === date.value);
        const cities = cityList(available);
        const preferredCity = changed ? current || preference : preference || current;
        const selectedCity = cities.find(city => sameCity(city, preferredCity)) || cities[0] || '';
        const group = form.querySelector('.r-city');
        const cityField = form.elements.pickup_city;
        cityField.disabled = !!trip.slots.length;
        cityField.required = !trip.slots.length;
        cityField.parentElement.hidden = !!trip.slots.length;
        if (group) {
            group.parentElement.hidden = !date.value;
            group.replaceChildren(...cities.map(value => {
                const label = document.createElement('label');
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = 'city';
                radio.value = value;
                radio.required = true;
                radio.checked = value === selectedCity;
                label.append(radio, ' ' + cityLabel(value, available));
                return label;
            }));
            if (!cities.length && date.value) group.textContent = 'Ville de départ à confirmer';
        }
        if (group) {
            const pickup = pickupField(group.parentElement, 'rPickup');
            const previous = changed === 'trip' ? '' : pickup.value;
            const forCity = available.filter(row => row.date === date.value && (!selectedCity || sameCity(row.city, selectedCity)));
            fillPickupField(pickup, forCity, previous || (matches ? chosen.key : ''));
        }
        const number = form.elements.count;
        if (!changed && number && number.value === '1') number.value = String(Math.min(100, travelers));
        updateDepositEstimate(form);
    }

    function reservationOptions(form) {
        const trip = trips.find(item=>item.id===form.elements.trip.value);
        const city = form.querySelector('input[name="city"]:checked')?.value || '';
        const point = form.elements.pickup_key?.value || '';
        const date = form.elements.date.value;
        return {
            trip, adults:Number(form.elements.count.value), children:Number(form.elements.children?.value || 0),
            code:form.elements.promo_code?.value.trim() || '',
            slot:trip?.slots.find(row=>row.date===date && (!city || sameCity(row.city,city)) && (!point || row.key===point)),
        };
    }

    function nextDateLabel() {
        return localCopy('Demander la prochaine date','طلب موعد الانطلاق المقبل','Ask about the next departure');
    }

    function reservationNeedsPrice(trip, children) {
        return !!trip && (trip.record.price == null || (children > 0 && trip.record.childPrice == null));
    }

    function showEstimate(breakdown, amounts) { window.demoAmounts = amounts;
        breakdown.querySelector('[data-estimate="total"]').textContent = formatBookingAmount(amounts.total);
        breakdown.querySelector('[data-estimate="deposit"]').textContent = formatBookingAmount(amounts.deposit);
        breakdown.querySelector('[data-estimate="remaining"]').textContent = formatBookingAmount(amounts.remaining);
    }

    function activitySelection(form) {
        const result={};
        for (const field of form.querySelectorAll('[data-extra-id]')) {
            if (!field.disabled && field.valueAsNumber>0) result[field.dataset.extraId]=field.valueAsNumber;
        }
        return JSON.stringify(result);
    }

    function activityCost(form,trip,people,enabled) {
        let group=form.querySelector('[data-extra-group]');
        const options=trip?.record.extras ?? [];
        if (!options.length) { group?.remove(); return 0; }
        if (!group) {
            group=document.createElement('fieldset');
            group.className='wide orion-extra-group';
            group.dataset.extraGroup='';
            form.querySelector('#rPromo').parentElement.before(group);
        }
        if (group.dataset.extraGroup!==trip.record.id) {
            group.dataset.extraGroup=trip.record.id;
            const title=document.createElement('legend');
            title.textContent=localCopy('Activités en option · quantités','أنشطة اختيارية · العدد','Optional activities · quantities');
            group.replaceChildren(title);
            for (const option of options) {
                const label=document.createElement('label');
                label.append(option.name+' · '+formatBookingAmount(option.cents));
                const quantity=document.createElement('input');
                Object.assign(quantity,{type:'number',min:'0',step:'1',value:'0',className:'control'});
                quantity.dataset.extraId=option.id;
                quantity.dataset.cents=option.cents;
                quantity.dataset.unitSize=String(option.unitSize || 1);
                quantity.dataset.activity=option.activity || option.id;
                quantity.addEventListener('input',()=>updateDepositEstimate(form));
                label.append(quantity);
                group.append(label);
            }
        }
        group.hidden=!enabled;
        group.disabled=!enabled;
        let total=0;
        const fields=[...group.querySelectorAll('input')];
        for (const field of fields) {
            field.disabled=!enabled;
            const taken=fields.reduce((n,other)=>other!==field && other.dataset.activity===field.dataset.activity
                ? n+(other.valueAsNumber||0)*Number(other.dataset.unitSize) : n,0);
            field.max=String(Math.max(0,Math.floor((people-taken)/Number(field.dataset.unitSize))));
        }
        for (const field of fields) {
            if (enabled && !field.validity.valid) return NaN;
            if (enabled) total+=Number(field.dataset.cents)*(field.valueAsNumber||0);
        }
        return total;
    }

    function updateDepositEstimate(form) {
        clearTimeout(quoteTimer);
        const breakdown = document.querySelector('#reservationSummary [data-deposit-estimate]');
        if (!breakdown) return;
        const { trip, adults, children, code, slot } = reservationOptions(form);
        const percent = trip?.record.depositPercent ?? live.depositPercent;
        const title = breakdown.parentElement.querySelector('[data-deposit-title]');
        const depositNote = breakdown.parentElement.querySelector('[data-deposit-note]');
        title.textContent = percent === 0 ? live.depositCopy.none : live.depositCopy.rate.replace('{percent}', String(percent));
        depositNote.textContent = [percent > 0 && percent < 100 ? live.depositCopy.payment : '',
            percent > 0 ? live.policy.terms : '', live.policy.payment].filter(Boolean).join(' ');
        const status = form.querySelector('#rPromoStatus');
        const button = form.querySelector('button[type="submit"],.wide button.btn');
        const datesOnly = !!trip && !trip.slots.length;
        const priceRequest = datesOnly || reservationNeedsPrice(trip, children);
        for (const name of ['customer_birth_date','identity_document']) {
            const input=form.elements[name];
            if (input) { input.disabled=datesOnly; input.parentElement.hidden=datesOnly; }
        }
        const section=form.closest('.r-form-page');
        for (const heading of [section?.querySelector('.section-head h2'),document.querySelector('#main .r-hero h1')]) {
            if (!heading) continue;
            if (datesOnly && !heading._bookingNodes) {
                heading._bookingNodes=Array.from(heading.childNodes);
                heading.textContent=nextDateLabel();
            } else if (!datesOnly && heading._bookingNodes) {
                heading.replaceChildren(...heading._bookingNodes);
                delete heading._bookingNodes;
            }
        }
        const waiting = !priceRequest && slot && adults+children > slot.places && adults+children <= slot.capacity;
        if (button && !button.dataset.normalLabel) button.dataset.normalLabel = button.innerHTML;
        if (button) {
            if (datesOnly) button.textContent=nextDateLabel();
            else if (priceRequest) button.textContent = 'Demander le tarif';
            else if (waiting) button.textContent = 'Rejoindre la liste d’attente';
            else button.innerHTML = button.dataset.normalLabel;
        }
        const extraCost=activityCost(form,trip,adults+children,!waiting && !priceRequest);
        const extras=activitySelection(form);
        const notice = form.querySelector('#rRequestNotice');
        notice.hidden = !priceRequest && !waiting;
        breakdown.parentElement.hidden=priceRequest || !!waiting || !slot;
        const policy=document.querySelector('#reservationSummary [data-cancellation-policy]');
        if (policy) policy.hidden=datesOnly || percent===0 || priceRequest || !!waiting;
        const summaryPrice=document.querySelector('#reservationSummary .notice');
        if (summaryPrice) summaryPrice.hidden=datesOnly;
        const holdInfo=form.querySelector('.orion-hold-info');
        if (holdInfo) holdInfo.hidden = !!waiting || priceRequest || !slot;
        const deadline=form.querySelector('.orion-refund-info');
        const daysLeft=slot ? (Date.parse(slot.date)-Date.parse(live.today))/86400000 : NaN;
        if (deadline) deadline.hidden=!!waiting || priceRequest || percent<=0 || !(daysLeft>=0 && daysLeft<live.policy.days);
        notice.textContent = datesOnly ? localCopy(
            'Aucun départ ouvert. Demandez la prochaine date sans réservation ni acompte.',
            'لا يوجد موعد مفتوح حالياً. يمكنك طلب الموعد المقبل دون حجز أو تسبيق.',
            'No open departures. Ask for the next date without booking or paying a deposit.')
            : priceRequest ? 'L’équipe vous répondra avec le tarif et les disponibilités. Aucun siège n’est réservé.'
            : waiting ? 'Ce départ est complet pour votre groupe.' : '';
        const promo = form.elements.promo_code;
        if (promo) {
            promo.disabled = !!waiting || priceRequest;
            promo.parentElement.hidden = promo.disabled;
        }
        if (status) status.textContent = '';
        breakdown.hidden = !!waiting || priceRequest || !trip || !slot || !Number.isFinite(extraCost)
            || !Number.isInteger(adults) || adults<1 || adults>100 || !Number.isInteger(children) || children<0 || children>100;
        if (breakdown.hidden) return;
        const total = Math.round(trip.record.price * 100)*adults + Math.round((trip.record.childPrice || 0)*100)*children + extraCost;
        const deposit = Math.floor((total * percent + 50) / 100);
        showEstimate(breakdown,{ total, deposit, remaining:total-deposit });
        if (!code || live.preview) return;
        status.textContent = 'Vérification du code…';
        quoteTimer = setTimeout(async () => {
            const stillCurrent = () => {
                if (!form.isConnected) return false;
                const current = reservationOptions(form);
                return current.trip === trip && current.slot?.id === slot?.id && current.adults === adults &&
                    current.children === children && activitySelection(form)===extras && current.code === code && !form.elements.promo_code.disabled;
            };
            try {
                const response = await demoRequest(apiUrl('quote'),{
                    method:'POST',credentials:'same-origin',body:new URLSearchParams({
                        csrf_token:live.csrf,slug:trip.record.id,departure_id:slot.id,num_adults:adults,num_children:children,promo_code:code,extras,
                    }),
                });
                const quote = await response.json();
                if (!stillCurrent()) return;
                if (!response.ok) { status.textContent = quote.error || 'Code indisponible.'; return; }
                showEstimate(breakdown,quote);
                status.textContent = localCopy('Réduction appliquée', 'تم تطبيق الخصم', 'Discount applied') + ' · ' + formatBookingAmount(quote.discount);
            } catch { if (stillCurrent()) status.textContent = 'La vérification est momentanément indisponible.'; }
        },300);
    }

    // Keep the floating help button clear of search fields on short screens.
    let searchForms = [];
    let helpFrame = 0;
    function checkHelpPosition() {
        if (helpFrame) return;
        helpFrame = requestAnimationFrame(() => {
            helpFrame = 0;
            const help = document.getElementById('helpBtn');
            if (!help) return;
            const bounds = help.getBoundingClientRect();
            const overlaps = matchMedia('(max-width: 760px)').matches && searchForms.some(form => {
                const box = form.getBoundingClientRect();
                return box.bottom > bounds.top && box.top < bounds.bottom
                    && box.right > bounds.left && box.left < bounds.right;
            });
            help.classList.toggle('orion-over-search', overlaps);
        });
    }
    window.addEventListener('scroll', checkHelpPosition, {passive:true});
    window.addEventListener('resize', checkHelpPosition);

    function bindSearch() {
        document.querySelectorAll('[data-form="search"],[data-form="rtripsearch"]').forEach(form => {
            const budget = form.elements.budget;
            if (budget?.tagName === 'SELECT') {
                const maximum = Math.ceil(Math.max(2500, ...catalog.map(t => Number(t.price) || 0)) / 50) * 50;
                for (const amount of [maximum, Number(state.budget)]) {
                    if (amount > 0 && !Array.from(budget.options).some(o => o.value === String(amount))) {
                        budget.add(new Option('≤ ' + amount.toLocaleString('fr-FR') + ' DH', String(amount)));
                    }
                }
                budget.value = state.budget || '';
            }
            const select = form.elements.city;
            if (select?.tagName === 'SELECT') setOptions(select, allCities(), state.city, select.options[0]?.text || 'Toutes les villes');
            if (form.elements.date && state.route === 'trips') form.elements.date.value = wantedDate;
            if (form.elements.travelers) {
                for (const option of form.elements.travelers.options) option.value = String(parseInt(option.text, 10));
                form.elements.travelers.value = String(travelers);
            }
        });
        const range = document.querySelector('[data-form="filters"] input[type="range"][name="budget"]');
        if (range) {
            const prices = catalog.map(t => Number(t.price)).filter(p => p > 0 && Number.isFinite(p));
            range.min = Math.floor(Math.min(650, ...prices, ...(state.budget ? [+state.budget] : [])) / 50) * 50;
            range.max = Math.ceil(Math.max(2500, ...prices, Number(state.budget) || 0) / 50) * 50;
            range.value = state.budget || range.max;
            range.nextElementSibling.textContent = 'Maximum : ' + range.value + ' DH';
        }
        const cityFilters = document.querySelector('[data-form="filters"] input[name="city"]')?.closest('fieldset');
        if (cityFilters) {
            const legend = cityFilters.querySelector('legend');
            cityFilters.replaceChildren(legend, ...['',...allCities()].map(value => {
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = 'city';
                input.value = value;
                input.checked = sameCity(value, state.city);
                label.append(input, ' ' + (value ? cityLabel(value) : 'Toutes'));
                return label;
            }));
        }
    }

    function contactFeedback(form, message, error = false, focus = false) {
        const feedback = form.querySelector('[data-contact-feedback]');
        feedback.textContent = message;
        feedback.hidden = !message;
        feedback.classList.toggle('is-error', error);
        feedback.setAttribute('role', error ? 'alert' : 'status');
        if (message && focus) feedback.focus();
    }

    function bindContact(form) {
        const page = form.closest('.r-question');
        page.id = 'question-form';
        const heading = page.querySelector('.form-layout > div h2');
        const swash = heading.querySelector('.swash');
        heading.replaceChildren('Votre message', ...(swash ? [swash] : []));
        if (state.route === 'contact') {
            const title = document.querySelector('#main .r-hero h1');
            const accent = title.querySelector('.swash');
            const label = orionText('Contact');
            title.replaceChildren(label, ...(accent ? [accent] : []));
            const crumb = document.querySelector('#main .r-hero .r-crumb');
            crumb.replaceChildren(crumb.querySelector('a[href="#home"]'), ' › ' + label);
            document.title = label + (live.lang === 'ar' ? ' — أوريون فوياج' : ' — Orion Voyage');
        }
        form.insertAdjacentHTML('afterbegin', `<p class="wide" id="question-reply-channel"></p>
            <p class="notice wide orion-contact-feedback" data-contact-feedback role="status" tabindex="-1" hidden></p>`);
        form.querySelector('#question-reply-channel').textContent = live.contactForm?.replyChannel
            || orionText('Indiquez un numéro de téléphone ou une adresse e-mail pour recevoir notre réponse.');
        const limits = {name:130, email:190, phone:30, message:3000};
        for (const [name, limit] of Object.entries(limits)) form.elements[name].maxLength = limit;
        for (const control of [form.elements.email, form.elements.phone]) {
            control.dir = 'ltr';
            control.setAttribute('aria-describedby','question-reply-channel');
        }
        if (state.route === 'contact' && live.contactForm) {
            for (const [name, value] of Object.entries(live.contactForm.fields)) {
                const field = form.elements[name];
                if (name === 'subject' && value && ![...field.options].some(option => option.value === value)) {
                    field.add(new Option(value, value));
                }
                if (value) field.value = value;
            }
            contactFeedback(form, live.contactForm.feedback, live.contactForm.error);
        }
        const quick = page.querySelector('.r-quick');
        const available = {wa:live.config.whatsapp, call:live.config.phone, email:live.config.email};
        for (const [action, value] of Object.entries(available)) {
            const button = quick.querySelector('[data-action="' + action + '"]');
            if (!value) button?.remove();
            else if (action !== 'wa') button?.querySelector('small').replaceChildren(value);
        }
        for (const [label, value] of [['Adresse', live.config.address], ['Horaires', live.config.hours]]) {
            if (!value) continue;
            const row = document.createElement('p');
            const name = document.createElement('b');
            name.textContent = orionText(label);
            row.append(name, ' · ', value);
            quick.append(row);
        }
        if (!Object.values(available).some(Boolean) && !live.config.address && !live.config.hours) quick.remove();
    }

    function bindFaq() {
        const categories = document.querySelector('.r-faq .catlist');
        if (!categories) return;
        const title = categories.querySelector('h3');
        const selector = document.createElement('details');
        selector.className = categories.className + ' orion-faq-categories';
        selector.open = !matchMedia('(max-width: 760px)').matches || !!state.faqCat;
        const summary = document.createElement('summary');
        summary.append(...title.childNodes);
        const buttons = document.createElement('div');
        buttons.className = 'orion-faq-category-buttons';
        for (const button of categories.querySelectorAll('button')) {
            button.setAttribute('aria-pressed', String(button.classList.contains('on')));
            buttons.append(button);
        }
        selector.append(summary, buttons);
        categories.replaceWith(selector);
    }

    render = function () {
        const service = state.route === live.route && agencyContent ? live.agencyService : null;
        if (service) {
            const heroPhoto = checkedImage(service.photo);
            if (heroPhoto) A.agencyService = heroPhoto;
            renderOriginal(() => rHero(`${esc(service.title)} <i class="swash"></i>`, esc(service.intro),
                'agencyService', esc(service.title), `<a class="btn" href="#demande">${esc(service.cta)}</a>`)
                + '<div data-agency-slot></div>');
            $('#main [data-agency-slot]').replaceWith(agencyContent);
            document.title = pageTitle;
        } else {
            renderOriginal();
        }
        if (state.route === 'home' || state.route === 'trips') bindSearch();
        if (state.route === 'trips') {
            const head = document.querySelector('.results-head');
            head?.setAttribute('id','results');
            const count = head?.querySelector('h2 .r-teal');
            if (live.lang === 'ar' && count?.nextSibling?.nodeType === Node.TEXT_NODE) {
                const n = Number(count.textContent);
                count.nextSibling.textContent = n >= 3 && n <= 10 ? ' رحلات مطابقة' : ' رحلة مطابقة';
            } else if (count?.textContent.trim() === '1' && count.nextSibling?.nodeType === Node.TEXT_NODE) {
                count.nextSibling.textContent = localCopy(' voyage trouvé',' رحلة مطابقة',' trip found');
            }
        }
        if (state.route === 'trip') {
            bindTrip();
            document.querySelector('.timeline')?.closest('section')?.setAttribute('id','programme');
        }
        const question = document.querySelector('[data-form="question"]');
        if (question) bindContact(question);
        if (state.route === 'faq') bindFaq();
        if (state.route === 'reserve') {
            const form = document.querySelector('[data-form="reserve"]');
            if (form) {
                const date = form.elements.date;
                date.type = 'hidden';
                date.parentElement.classList.add('wide', 'orion-reservation-dates');
                date.previousElementSibling.textContent = 'Date de départ';
                date.previousElementSibling.removeAttribute('for');
                date.previousElementSibling.id = 'rDateLabel';
                date.insertAdjacentHTML('afterend', '<div data-reservation-dates role="group" aria-labelledby="rDateLabel"></div>');
                const phoneField = form.querySelector('#rphone')?.parentElement;
                if (phoneField) {
                    form.querySelector('#rname')?.parentElement?.remove();
                    phoneField.insertAdjacentHTML('beforebegin', live.bookingContactFields);
                    phoneField.remove();
                    form.method = 'post';
                }
                form.querySelector('.r-city').parentElement.insertAdjacentHTML('afterend', `<div hidden>
                    <label for="rPreferredCity">Ville de départ *</label>
                    <input id="rPreferredCity" name="pickup_city" maxlength="100" disabled>
                </div>`);
                const adultField = form.querySelector('#rnum').closest('div.r-stepper').parentElement;
                adultField.querySelector('label').textContent = 'Adultes *';
                adultField.insertAdjacentHTML('afterend', `<div><label for="rChildren">Enfants</label>
                    <input type="number" id="rChildren" name="children" min="0" max="100" value="0" required></div>`);
                form.querySelector('#rmsg').closest('.wide').insertAdjacentHTML('beforebegin',
                    `<div class="wide"><label for="rPromo">Code promo</label><input id="rPromo" name="promo_code" maxlength="40">
                    <small id="rPromoStatus" role="status"></small></div>`);
                form.querySelector('#rmsg').closest('.wide').insertAdjacentHTML('beforebegin',
                    '<p class="wide" id="rRequestNotice" role="status" hidden></p>');
                const submit = form.querySelector('button[type="submit"], .wide button.btn');
                if (submit) submit.textContent = 'Envoyer ma demande →';
                const saved = pendingSearch;
                pendingSearch = null;
                const trip = currentTrip();
                if (trip && saved?.slug === trip.record.id) {
                    const slot = trip.slots.find(row => row.date === saved.date && row.city === saved.city
                        && (!saved.key || row.key === saved.key));
                    if (slot) chosen = {slug:saved.slug, date:slot.date, city:slot.city, key:slot.key, id:slot.id};
                    for (const [id, value, min] of [['rnum', saved.adults, 1], ['rChildren', saved.children, 0]]) {
                        const field = form.querySelector('#' + id);
                        if (Number.isInteger(value) && value >= min && value <= Number(field.max || 100)) field.value = value;
                    }
                }
                syncReservation(form);
            }
        }
        searchForms = [...document.querySelectorAll('#main .oh-search, #main .r-search')];
        checkHelpPosition();
        customerWorkflow.bind();
        bindPublicContent(currentTrip());
        for (const link of document.querySelectorAll('a.orion-footer-home')) link.href = footerHomeUrl.href;
        const contactUrl = new URL(live.config.base + '/contact.html', location.href);
        if (live.lang !== 'fr') contactUrl.searchParams.set('lang', live.lang);
        for (const link of document.querySelectorAll('a[href="#contact"]')) link.href = contactUrl.href;
        bindCardValues();
        finishPage();
        if (!live.preview) bindCatalogLinks();
        if (service) {
            const site = new URL(live.config.base + '/index.html');
            if (live.lang !== 'fr') site.searchParams.set('lang', live.lang);
            for (const link of document.querySelectorAll('#header a[href^="#"], #footer a[href^="#"], .r-hero .r-crumb a')) {
                site.hash = link.hash;
                link.href = site.href;
            }
        }
        for (const [action, value] of [['call', live.config.phone], ['email', config.email]]) {
            for (const caption of document.querySelectorAll(`#main [data-action="${action}"] small`)) {
                if (caption.textContent === 'À configurer') caption.textContent = value || 'Via le formulaire';
            }
        }
    };

    function navigate() {
        const [next, raw] = location.hash.slice(1).split('/');
        if (next === 'demande' && agencyContent) {
            if (state.route !== live.route || !agencyContent.isConnected) {
                state.route = live.route;
                render();
            }
            agencyContent.scrollIntoView();
            return;
        }
        const anchor = ['main','storyIntro','dates','programme','results','question-form'].includes(next) ? next : '';
        const anchorSelector = anchor === 'dates' ? '.detail-side' : '#' + anchor;
        const target = anchor && $('#navLinks') && document.querySelector(anchorSelector);
        if (target) {
            target.scrollIntoView();
            return;
        }
        const alias = { explorer:'home', conseils:'faq', storyIntro:'story' };
        const requestedPath = alias[next] || next;
        let requested = routes.has(requestedPath) ? requestedPath : live.route;
        let id = live.slug;
        if (routes.has(requestedPath)) {
            try { id = decodeURIComponent(raw || ''); }
            catch { requested = live.route; }
        }
        if (requested === 'trip' || requested === 'reserve') {
            id = bySlug.get(id)?.id || id;
        }
        if (requested !== state.route) {
            const city = state.city;
            resetState();
            if (['trip', 'reserve'].includes(requested)) state.city = city;
        }
        state.route = requested;
        state.id = id;
        if (requested === 'trips' && raw) state.region = catalog.find(item=>item.regionKey===id)?.region || id;
        if (requested === 'trips' && pendingSearch) {
            const saved = pendingSearch;
            pendingSearch = null;
            if (allCities().includes(saved.city)) state.city = saved.city;
            for (const key of ['region','type']) {
                if (catalog.some(t => key==='type' ? t.types.includes(saved[key]) : t.region === saved[key])) state[key] = saved[key];
            }
            if (/^\d{1,3}$/.test(saved.duration)) state.duration = saved.duration;
            if (/^\d{1,9}$/.test(saved.budget)) state.budget = saved.budget;
            if (['price','name'].includes(saved.sort)) state.sort = saved.sort;
            if (/^\d{4}-\d\d-\d\d$/.test(saved.wantedDate)) wantedDate = saved.wantedDate;
            if (Number.isSafeInteger(saved.travelers) && saved.travelers > 0) travelers = saved.travelers;
        }
        if ($('#modal').open) $('#modal').close();
        if ((requested === 'trip' || (requested === 'reserve' && raw)) && !currentTrip()) {
            nav();
            footer();
            $('#main').innerHTML = '<div class="wrap section"><p>Ce voyage n’est pas disponible.</p><a class="btn" href="#trips">Voir les voyages</a></div>';
            $('#footer').hidden = false;
        } else {
            render();
        }
        if (anchor) document.querySelector(anchorSelector)?.scrollIntoView();
        else window.scrollTo({ top: 0, behavior: 'instant' });
    }

    window.removeEventListener('hashchange', originalRoute);
    window.addEventListener('hashchange', navigate);
    document.addEventListener('click', event => {
        if (event.target.closest('[data-action="reset"]') && state.route === 'trips') {
            wantedDate = '';
            travelers = 1;
            if (location.hash.startsWith('#trips/')) history.replaceState(null, '', '#trips');
        }
        const target = event.target.closest('[data-action="call"], [data-action="email"]');
        if (!target || (target.dataset.action === 'email' && config.email)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (target.dataset.action === 'call' && live.config.phone) {
            location.href = 'tel:' + live.config.phone;
        } else {
            $('#modal').close();
            go('question');
        }
    }, true);
    document.addEventListener('click', event => {
        if (event.target.closest('[data-oh-slide],[data-oh-dot]')) {
            bindCardValues();
            if (!live.preview) bindCatalogLinks();
        }
        const countButton = event.target.closest('[data-count]');
        if (countButton?.form) updateDepositEstimate(countButton.form);
    });
    document.addEventListener('input', event => {
        if (['rnum','rChildren','rPromo'].includes(event.target.id) && event.target.form) updateDepositEstimate(event.target.form);
    });
    document.addEventListener('change', event => {
        if (event.target.id === 'lang') {
            event.stopImmediatePropagation();
            const url = new URL(location.href);
            if (event.target.value === 'fr') url.searchParams.delete('lang');
            else url.searchParams.set('lang',event.target.value);
            const file = url.pathname.split('/').pop() || 'index.html';
            const baseName = file.replace(/(?:-ar|-en)?[.]html$/,'');
            url.pathname = new URL('./'+baseName+(event.target.value==='fr'?'':'-'+event.target.value)+'.html', location.href).pathname;
            if (url.href !== location.href) {
                if (state.route === 'reserve') {
                    const form = document.querySelector('[data-form="reserve"]');
                    if (form) {
                        const trip = trips.find(t => t.id === form.elements.trip.value);
                        const city = form.querySelector('input[name="city"]:checked')?.value;
                        const date = form.elements.date.value;
                        const key = form.querySelector('#rPickup')?.value;
                        const slot = trip?.slots.find(row => row.date === date && row.city === city && row.key === key);
                        if (trip) url.hash = 'reserve/' + encodeURIComponent(trip.id);
                        try {
                            sessionStorage.setItem('orion:demo:search', JSON.stringify({
                                url:url.href, at:Date.now(), slug:trip?.record.id, date, city, key:slot?.key,
                                adults:Number(form.querySelector('#rnum').value), children:Number(form.querySelector('#rChildren').value)
                            }));
                        } catch { /* Keep the selected trip in the URL. */ }
                    }
                }
                if (state.route === 'trips') {
                    const {city, region, duration, type, budget, sort} = state;
                    try {
                        sessionStorage.setItem('orion:demo:search', JSON.stringify({
                            url:url.href, at:Date.now(), city, region, duration, type, budget, sort, wantedDate, travelers
                        }));
                    } catch { /* Storage may be disabled. */ }
                }
                location.assign(url.href);
            }
        }
    }, true);
    document.addEventListener('change', event => {
        const form = event.target.closest('[data-form="reserve"]');
        if (form && ['city', 'date', 'trip'].includes(event.target.name)) syncReservation(form, event.target.name);
    });

    function showSuccess({ reference, amounts, trackedInAccount }, opener) {
        const money = new Intl.NumberFormat(live.lang === 'ar' ? 'fr-FR' : locale, { maximumFractionDigits: 2 });
        const summary = amounts ? [
            ['Total de la réservation', amounts.total],
            ['Acompte demandé', amounts.deposit],
            ['Solde après acompte', amounts.remaining],
        ] : [];
        const whatsappText = orionText('Bonjour Orion Voyage, ma demande porte la référence') + ' ' + reference;
        const whatsapp = config.whatsapp ? `<a class="orion-confirm-link" target="_blank" rel="noopener"
            href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent(whatsappText)}">Continuer sur WhatsApp</a>` : '';
        const dialog = document.getElementById('modal');
        dialog.setAttribute('aria-labelledby', 'orion-confirm-title');
        dialog.setAttribute('aria-describedby', 'orion-confirm-message');
        showModal(`<div class="orion-booking-success">
            <header class="orion-confirm-header">
                <button class="orion-confirm-close" type="button" data-action="close" aria-label="Fermer"><span aria-hidden="true">×</span></button>
                <img class="orion-confirm-logo" src="${esc(live.content.presentation?.images?.logo || live.config.base+'/assets/orion-voyage/logo.png')}" alt="Orion Voyage" width="448" height="166">
                <span class="orion-confirm-mark" aria-hidden="true">${ic('check')}</span>
                <h2 id="orion-confirm-title">${demoTitle}</h2>
                <p id="orion-confirm-message">${esc((amounts?.policy || live.policy).confirmation)}</p>
            </header>
            <div class="orion-confirm-body">
                <div class="orion-confirm-reference">
                    <div>
                        <p>Référence de la demande</p>
                        <bdi class="orion-confirm-code" dir="ltr" translate="no">${esc(reference)}</bdi>
                    </div>
                    <button class="orion-confirm-copy" type="button">Copier</button>
                    <p class="orion-confirm-feedback" role="status"></p>
                </div>
                ${summary.length ? `<dl class="orion-confirm-amounts">${summary.map(([label, cents]) =>
                    `<div><dt>${label}</dt><dd><bdi dir="ltr">${money.format(cents / 100)}</bdi> ${currency}</dd></div>`
                ).join('')}</dl>` : ''}
                <div class="orion-confirm-actions">
                    <button type="button" class="btn orion-confirm-done" data-action="close">Terminé</button>
                    ${trackedInAccount || whatsapp ? `<div class="orion-confirm-links">
                        ${trackedInAccount ? '<a class="orion-confirm-link" href="#login">Suivre ma réservation</a>' : ''}
                        ${whatsapp}
                    </div>` : ''}
                </div>
            </div>
        </div>`);
        dialog.addEventListener('close', () => {
            if (dialog.open && dialog.querySelector('.orion-booking-success')) return;
            dialog.removeAttribute('aria-labelledby');
            dialog.removeAttribute('aria-describedby');
            if (!dialog.open && opener?.isConnected) opener.focus({ preventScroll:true });
        }, { once:true });
        const code = dialog.querySelector('.orion-confirm-code');
        const feedback = dialog.querySelector('.orion-confirm-feedback');
        dialog.querySelector('.orion-confirm-copy').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(reference);
                feedback.textContent = orionText('Référence copiée.');
            } catch {
                if (!code.isConnected || !dialog.open) return;
                const range = document.createRange();
                range.selectNodeContents(code);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                feedback.textContent = orionText('Copiez la référence sélectionnée.');
            }
        });
    }

    document.addEventListener('submit', async event => {
        const form = event.target;
        const mode = form.dataset.form;
        if (!['search','rtripsearch','reserve','question','newsletter'].includes(mode)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const values = Object.fromEntries(new FormData(form));

        if (mode === 'search' || mode === 'rtripsearch') {
            wantedDate = values.date || '';
            travelers = Math.max(1, Number(values.travelers || travelers) || 1);
            Object.assign(state, { route:'trips', region:values.region || '', duration:values.duration || '',
                type:values.type || '', city:values.city || '', budget:values.budget || '', page:1 });
            if (location.hash === '#trips') render();
            else go('trips');
            return;
        }

        if (live.preview) {
            toast('Aucun envoi en mode aperçu.');
            return;
        }
        if (busy) return;
        let fields;
        let bookingAction = 'book';
        if (mode === 'reserve') {
            const { trip, adults, children, slot:departure } = reservationOptions(form);
            if (!trip) return toast('Ce voyage est indisponible.');
            if (!trip.slots.length) bookingAction='date-request';
            else if (reservationNeedsPrice(trip, children)) bookingAction = 'price-request';
            if (trip.slots.length && !departure) {
                if (!values.date) {
                    const picker = form.querySelector('.orion-departure-picker');
                    if (picker) {
                        picker.open = true;
                        picker.querySelector('summary').focus();
                    }
                }
                return toast('Sélectionnez une date et une ville correspondant à un départ disponible.');
            }
            if (bookingAction === 'book' && departure && adults+children > departure.capacity) return toast('Ce groupe dépasse la capacité du départ.');
            if (bookingAction === 'book' && departure && adults+children > departure.places) bookingAction = 'waitlist';
            fields = {
                slug:trip.record.id, departure_id:departure?.id || '', departure_date:values.date || '',
                pickup_key:values.pickup_key || '', pickup_city:values.pickup_city || '',
                customer_civility:values.customer_civility, customer_first_name:values.customer_first_name,
                customer_last_name:values.customer_last_name, customer_birth_date:values.customer_birth_date || '',
                customer_dial_code:values.customer_dial_code, customer_phone:values.customer_phone,
                customer_email:values.customer_email || '', message:values.message || '',
                wa_opt_in:form.querySelector('[name=wa_opt_in]')?.checked ? '1' : '0',
                consent:form.querySelector('[name=consent]')?.checked ? '1' : '0',
                identity_document:values.identity_document || '',
                ...(bookingAction === 'book' ? {promo_code:values.promo_code || '',extras:activitySelection(form),
                    policy_version:live.policyVersion,shown_rate:trip.record.depositPercent ?? live.depositPercent} : {}),
                num_adults:adults, num_children:children, request_key:requestKey,
            };
        } else if (mode === 'newsletter') {
            fields = { email:form.querySelector('input[type="email"]')?.value || '' };
        } else {
            fields = { name:values.name, email:values.email || '', phone:values.phone || '', subject:values.subject, message:values.message };
        }
        busy = true;
        const submit = form.querySelector('button.btn');
        if (submit) submit.disabled = true;
        if (mode === 'question') contactFeedback(form, '');
        try {
            if (mode === 'reserve') {
                const result = await customerWorkflow.submitBooking(bookingAction,fields);
                if (!result.amounts) {toast(demoNotice);return;} if (result.dateRequested) {
                    const feedback=form.querySelector('#rRequestNotice');
                    feedback.textContent=localCopy('Demande envoyée à l’agence. Aucune place réservée et aucun acompte à verser.',
                        'توصلت الوكالة بطلب الموعد المقبل. لم يُحجز مقعد ولا يلزم دفع أي تسبيق.',
                        'Request sent to the agency. No seat booked and no deposit due.');
                    feedback.hidden=false;
                    feedback.tabIndex=-1;
                    feedback.focus();
                    feedback.scrollIntoView({block:'center'});
                } else if (result.priceRequested) toast('Votre demande de tarif a été envoyée.');
                else if (result.waitlisted) toast('Votre demande de liste d’attente est enregistrée.');
                else showSuccess(result, submit);
                if (crypto.getRandomValues) requestKey = Array.from(crypto.getRandomValues(new Uint8Array(32)),
                    value => value.toString(16).padStart(2, '0')).join('');
                return;
            }
            const result = await demoRequest(apiUrl(mode === 'newsletter' ? 'newsletter' : 'contact'), {
                method:'POST', credentials:'same-origin',
                body:new URLSearchParams({ ...fields, csrf_token:live.csrf }),
            });
            const reply = await result.json();
            if (!result.ok) {
                const message = reply.error || orionText('Réessayez dans quelques instants.');
                if (mode === 'question') contactFeedback(form, message, true, true);
                else toast(message);
                return;
            }
            form.reset();
            if (mode === 'question') {
                contactFeedback(form, demoNotice, false, true);
                return;
            }
            toast(mode === 'newsletter' ? reply.message : demoNotice);
        } catch (error) {
            const message = error instanceof SyntaxError || error instanceof TypeError
                ? orionText('L’envoi n’a pas abouti. Réessayez ou rechargez la page.') : error.message;
            if (mode === 'question') contactFeedback(form, message, true, true);
            else toast(message);
        } finally {
            busy = false;
            if (submit) submit.disabled = false;
        }
    }, true);

    let pendingSearch;
    try {
        const saved = JSON.parse(sessionStorage.getItem('orion:demo:search'));
        sessionStorage.removeItem('orion:demo:search');
        if (saved?.url === location.href && Date.now() - saved.at < 60000) pendingSearch = saved;
    } catch { /* Use the normal URL filters. */ }
    state.city = live.filters.city || '';
    navigate();
})();
