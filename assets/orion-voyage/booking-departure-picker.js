(() => {
    'use strict';

    const labels = {
        fr: { choose:'Sélectionner votre date', pending:'Dates à confirmer', price:'Tarif à confirmer',
            one:'1 place disponible', places:'places disponibles', full:'Complet', currency:'DH' },
        ar: { choose:'اختر تاريخ الانطلاق', pending:'التواريخ قيد التأكيد', price:'السعر قيد التأكيد',
            one:'مقعد واحد متاح', places:'مقاعد متاحة', full:'مكتمل', currency:'درهم' },
        en: { choose:'Select your departure date', pending:'Dates to be confirmed', price:'Price to be confirmed',
            one:'1 seat available', places:'seats available', full:'Sold out', currency:'MAD' },
    };
    const locales = { fr:'fr-FR', ar:'ar-MA', en:'en-GB' };
    const calendarIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 10h16"/></svg>';

    window.orionDeparturePicker = function (root, options, selected, onSelect, language = document.documentElement.lang) {
        const copy = labels[language] || labels.fr;
        const locale = locales[language] || locales.fr;
        const longDate = new Intl.DateTimeFormat(locale, { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' });
        const monthName = new Intl.DateTimeFormat(locale, { month:'long', year:'numeric', timeZone:'UTC' });
        const number = new Intl.NumberFormat(language === 'ar' ? 'fr-FR' : locale, { maximumFractionDigits:2 });
        const readDate = option => new Date(option.date + 'T00:00:00Z');
        const dateLabel = option => longDate.format(readDate(option));
        const dates = [...options].sort((a, b) => a.date.localeCompare(b.date));

        const makeCard = (option, interactive) => {
            const card = document.createElement(interactive ? 'button' : 'div');
            card.className = 'orion-departure-option';
            if (interactive) {
                card.type = 'button';
                card.disabled = !!option.disabled;
                card.setAttribute('aria-pressed', String(option.value === selected));
            }
            const date = document.createElement('time');
            date.dateTime = option.date;
            date.textContent = dateLabel(option);
            const details = document.createElement('span');
            details.className = 'orion-departure-option-details';
            const price = document.createElement('strong');
            price.textContent = option.price == null ? copy.price : number.format(option.price) + ' ' + copy.currency;
            const availability = document.createElement('span');
            availability.className = 'orion-departure-availability';
            availability.dataset.full = String(option.places === 0);
            availability.textContent = option.places === 0 ? copy.full
                : option.places === 1 ? copy.one
                    : language === 'ar' && option.places === 2 ? 'مقعدان متاحان'
                    : number.format(option.places) + ' ' + (language === 'ar' && option.places > 10 ? 'مقعداً متاحاً' : copy.places);
            details.append(price, availability);
            card.append(date, details);
            return card;
        };

        if (!dates.length) {
            const pending = document.createElement('p');
            pending.className = 'orion-departure-pending';
            pending.textContent = copy.pending;
            root.replaceChildren(pending);
            return;
        }
        if (dates.length === 1) {
            root.replaceChildren(makeCard(dates[0], false));
            return;
        }

        const picker = document.createElement('details');
        picker.className = 'orion-departure-picker';
        const trigger = document.createElement('summary');
        const title = document.createElement('span');
        const active = dates.find(option => option.value === selected);
        title.textContent = active ? dateLabel(active) : copy.choose;
        trigger.innerHTML = calendarIcon;
        trigger.append(title);
        const list = document.createElement('div');
        list.className = 'orion-departure-options';
        const choices = [];
        let previousMonth;
        for (const option of dates) {
            const month = option.date.slice(0, 7);
            if (month !== previousMonth) {
                const heading = document.createElement('p');
                heading.className = 'orion-departure-month';
                heading.textContent = monthName.format(readDate(option));
                list.append(heading);
                previousMonth = month;
            }
            const card = makeCard(option, true);
            choices.push(card);
            card.addEventListener('click', () => {
                for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === card));
                title.textContent = dateLabel(option);
                picker.open = false;
                trigger.focus();
                onSelect(option.value);
            });
            list.append(card);
        }
        picker.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || !picker.open) return;
            event.preventDefault();
            picker.open = false;
            trigger.focus();
        });
        picker.append(trigger, list);
        root.replaceChildren(picker);
    };
})();
