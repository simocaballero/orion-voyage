(() => {
    'use strict';

    const asset = (key, url, fallback) => {
        if (!url) return fallback;
        try {
            const parsed = new URL(url, location.href);
            if(location.protocol==='file:' && parsed.href.startsWith(new URL('./',location.href).href))return parsed.href;
            if (!['http:','https:'].includes(parsed.protocol) ||
                (parsed.protocol === 'http:' && parsed.origin !== location.origin)) return fallback;
            A[key] = parsed.href.replace(/['"()<>]/g, character => '%' + character.charCodeAt(0).toString(16));
            return key;
        } catch { return fallback; }
    };

    window.orionPublicContent = function (live) {
        const content = live.content || {};
        const {images = {}} = content.presentation || {};
        const copy = {...content.presentation?.copy};
        for (const key of ['logo','h_hero','h_story','h_atlas','h_desert','h_nord','h_villes','h_cote']) {
            if (images[key]) asset(key, images[key], '');
        }
        if (images.logo) A.loginBrand = A.logo;
        const write = (node, text) => {
            if (!node || typeof text!=='string' || !text.trim()) return;
            node.setAttribute('translate','no');
            if (node.textContent !== text) node.textContent = text;
        };
        window.applyOrionBrand = root => {
            if (!copy.slogan || !root) return;
            for (const label of root.querySelectorAll('.orion-brand-slogan')) {
                write(label, copy.slogan);
                label.dir = 'auto';
            }
        };
        const modal = document.getElementById('modal');
        if (modal && copy.slogan) new MutationObserver(()=>applyOrionBrand(modal)).observe(modal,{childList:true,subtree:true});

        const smallScreen = matchMedia('(max-width: 760px)');
        function fitFooter() {
            document.querySelectorAll('.oh-footer-grid > div:not(.oh-foot-brand)').forEach(group=>{
                const panel = group.querySelector(':scope > details.orion-foot-fold');
                if (!smallScreen.matches) {
                    if(panel) group.replaceChildren(panel.querySelector('h3'), ...panel.querySelector('.foot-body').childNodes);
                    return;
                }
                const heading = group.querySelector(':scope > h3');
                if(panel || !heading) return;
                const fold = document.createElement('details');
                fold.className='orion-foot-fold';
                const summary=document.createElement('summary');
                const body=document.createElement('div');
                body.className='foot-body';
                summary.append(heading);
                body.append(...group.childNodes);
                fold.append(summary,body);
                group.append(fold);
            });
        }
        smallScreen.addEventListener('change',fitFooter);
        function applyPresentation() {
            applyOrionBrand(document);
            const set = (selector,key) => write(document.querySelector(selector),copy[key]);
            const hero = document.querySelector('.oh-copy h1');
            if (hero && copy.intro) hero.firstChild.nodeValue=copy.intro+' ';
            if (hero && copy.ending) hero.lastChild.nodeValue=copy.ending;
            set('.oh-copy i','accent');
            set('.oh-copy .oh-eyebrow','eyebrow');
            set('.oh-copy p','summary');
            const action=document.querySelector('.oh-buttons a.btn');
            if (action && copy.discover) action.lastChild.nodeValue=' '+copy.discover+' →';
            set('.oh-upcoming .oh-eyebrow','upcoming');
            set('.oh-feature .gold','featured');
            const why = document.querySelector('.oh-values h2');
            if (why && copy.why) why.firstChild.nodeValue=copy.why+' ';
            set('.oh-values h2 strong','whyBrand');
            for (const [selector,title,description] of [['.oh-trust > div','trust','trustDetail'],['.oh-val','value','detail']]) {
                document.querySelectorAll(selector).forEach((item,i)=>{
                    write(item.querySelector('b'),copy[title+i]);
                    write(item.querySelector('small'),copy[description+i]);
                });
            }
            set('.oh-story p','story');
            for (const [selector,key] of [['.oh-steps','steps'],['.oh-articles','journal'],['.oh-faq','faq']]) {
                write(document.querySelector(selector)?.parentElement.querySelector('.oh-sub'),copy[key]);
            }
            if (state.route==='story') {
                set('.r-hero p','aboutIntro');
                set('.r-story-cta h2','join');
                const banner=document.querySelector('.r-hero');
                if (banner && images.aboutHero) banner.style.backgroundImage='url("'+images.aboutHero+'")';
                document.querySelectorAll('.r-story-values p').forEach((node,i)=>write(node,copy[['vision','mission','values'][i]]));
                document.querySelectorAll('.r-story-collage img').forEach((node,i)=>{
                    if (images['about'+i]) node.src=images['about'+i];
                });
            }
            set('.oh-news-copy h2','newsTitle');
            set('.oh-news-copy p','newsText');
            set('.oh-news button','subscribe');
            document.querySelectorAll('.oh-insta-photos img').forEach((photo,i)=>{
                if (images['instagram'+i]) photo.src=images['instagram'+i];
            });
            const account=document.querySelector('.oh-insta-label a');
            if (account && live.config.instagram) {
                const handle=new URL(live.config.instagram).pathname.split('/')[1];
                if (handle) account.textContent='@'+handle;
            }
            for (const footer of document.querySelectorAll('.oh-footer')) {
                if (images.footer) footer.style.setProperty('--foot','url("'+images.footer+'")');
                write(footer.querySelector('.oh-foot-brand p'),copy.footer);
                write(footer.querySelector('.oh-footer-grid > div:nth-child(2) h3'),copy.links);
                write(footer.querySelector('.oh-contact h3'),copy.contact);
                write(footer.querySelector('.oh-contact p span'),copy.location || live.config.address);
                write(footer.querySelector('.oh-foot-help h3'),copy.help);
                write(footer.querySelector('.end > span:first-child'),copy.copyright);
                for (const item of footer.querySelectorAll('.socials > [aria-label]')) {
                    const name=item.getAttribute('aria-label').split(' ')[0];
                    const url=live.config.socials?.[name.toLowerCase()+'_url'];
                    if (!url) { item.remove(); continue; }
                    const link=document.createElement('a');
                    link.href=url;
                    link.target='_blank';
                    link.rel='noopener noreferrer';
                    link.setAttribute('aria-label',name);
                    link.title=name;
                    link.append(...item.childNodes);
                    item.replaceWith(link);
                }
            }
        }
        const originalFaq = faq.slice();
        const referenceExperiences = new Map(experiences.map(item => [item.id, item]));
        experiences.splice(0, experiences.length, ...live.experiences.map((item, index) => ({
            ...item, desc: item.desc || referenceExperiences.get(item.id)?.desc || '',
            photo: asset('public_experience_' + index, item.image, referenceExperiences.get(item.id)?.photo || 'landscape'),
        })));
        if (Array.isArray(content.faq)) {
            faq.splice(0, faq.length, ...content.faq.map(item => [item.region || 'Informations', item.name, item.desc]));
        } else if (faq[0]) {
            faq[0][2] = 'Choisissez un voyage et un départ, puis envoyez votre demande de réservation. L’équipe confirme les disponibilités et vous indique les modalités de paiement.';
            faq[5][2] = live.policy.cancel;
            if (live.policy.payment) faq[1][2]=live.policy.payment;
            faq[7][2] = 'Consultez la fiche du voyage pour voir les villes et les points de rendez-vous de chaque départ.';
        }
        articles.splice(0, articles.length, ...(content.articles || []).map((item, index) => ({
            id:item.id, name:item.name, region:item.region || 'Journal Orion', desc:item.intro || item.desc, body:item.desc,
            photo:asset('public_article_' + index, item.image, 'landscape'),
        })));
        const articleUrls = new Map((content.articles || []).map(item => ['#article/' + item.id, item.url]));
        config.videoUrl = content.home?.video || '';

        const originalHome = home;
        home = function () {
            if (faq.length >= 2) return originalHome();
            const current = faq.slice();
            faq.push(...originalFaq.slice(0,2 - faq.length));
            try { return originalHome(); }
            finally { faq.splice(0,faq.length,...current); }
        };
        catalogDetail = function (kind) {
            const isDestination = kind === 'destination';
            const item = (isDestination ? dest : experiences).find(value=>value.id===state.id);
            if (!item) return `<div class="wrap section"><p>Cette page est indisponible.</p>${btn('trips','Voir les voyages')}</div>`;
            return hero(esc(item.name),esc(item.desc),item.photo,isDestination ? 'Destinations' : 'Expériences')
                + `<div class="wrap section"><div class="split"><div class="story-image" style="${bg(item.photo)};min-height:300px"></div>
                <div class="panel"><div class="eyebrow">${esc(item.region)}</div><h2>Découvrez ${esc(item.name)}</h2>
                <p class="orion-public-copy">${esc(item.desc)}</p>${btn('trips','Voir tous les voyages')}${btn('question','Poser une question','','light')}</div></div>
                <section class="section">${head('Voyages à découvrir')}<div class="grid three"></div></section></div>`;
        };
        article = function () {
            const item = articles.find(value=>value.id===state.id);
            if (!item) return `<div class="wrap section"><p>Aucun article publié à cette adresse.</p>${btn('blog','Le journal Orion')}</div>`;
            return hero(esc(item.name),esc(item.region),item.photo,'Blog › Article')
                + `<article class="wrap section readable"><div class="eyebrow"><a href="${esc(live.config.blogUrl)}">Blog</a> › ${esc(item.region)}</div>
                <h2>${esc(item.name)}</h2><p class="orion-public-copy">${esc(item.body)}</p>${img(item.photo,item.name)}
                ${btn('trips','Voir tous les voyages')} ${btn('question','Poser une question','','light')}</article>`;
        };
        legal = function (privatePage) {
            const title = privatePage ? 'Politique de confidentialité' : 'Conditions d’utilisation';
            const raw = privatePage ? content.privacy : content.legal;
            const defaults = privatePage ? live.config.privacy : [
                'La demande devient une réservation confirmée après validation par notre équipe.',
                live.policy.cancel,
                live.depositCopy.terms,live.policy.terms,live.policy.payment,live.policy.hold,
            ];
            const custom = raw?.trim() ? raw.trim().split(/\n\s*\n/) : [];
            const paragraphs = [...new Set([...(privatePage && custom.length ? [] : defaults), ...custom].filter(Boolean))];
            return hero(title, '', 'landscape', title) + `<div class="wrap section readable">
                <div class="panel">${paragraphs.map(text => `<p class="orion-public-copy">${esc(text)}</p>`).join('')}
                    ${privatePage ? '' : live.agencyPhotoCredits || ''}</div></div>`;
        };

        function reviewsHtml(items) {
            return items.map(item => `<div class="oh-review">
                <span class="reviewmark" aria-hidden="true">❝</span>
                <div><strong>${esc(item.rating)}/5 · ${esc(item.trip)}</strong>
                <p class="orion-public-copy">${esc(item.comment)}</p></div>
            </div>`).join('');
        }

        function bindReviewCarousel(carousel, labels) {
            const strip = carousel.querySelector('.orion-home-review-strip');
            const motion = carousel.querySelector('[data-review-motion]');
            const pages = strip.childElementCount;
            const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
            const canHover = matchMedia('(hover: hover)');
            const delay = 7000;
            let playing = !reducedMotion.matches;
            let nextAt = performance.now() + delay;

            const rtl = () => getComputedStyle(strip).direction === 'rtl';
            const postpone = () => { nextAt = performance.now() + delay; };
            function move(direction) {
                const current = Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth);
                const next = (current + direction + pages) % pages;
                strip.scrollTo({
                    left: next * strip.clientWidth * (rtl() ? -1 : 1),
                    behavior: reducedMotion.matches ? 'instant' : 'smooth',
                });
                postpone();
            }
            function describeMotion() {
                motion.setAttribute('aria-label', playing ? labels.pause : labels.play);
                motion.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
            }

            carousel.querySelectorAll('[data-review-move]').forEach(button => {
                button.addEventListener('click', () => move(Number(button.dataset.reviewMove)));
            });
            motion.addEventListener('click', () => {
                playing = !playing;
                describeMotion();
                postpone();
            });
            strip.addEventListener('scroll', postpone, {passive:true});
            strip.addEventListener('pointerdown', postpone, {passive:true});
            strip.addEventListener('keydown', event => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                move((event.key === 'ArrowRight') === rtl() ? -1 : 1);
            });

            describeMotion();
            const clock = window.setInterval(() => {
                if (!carousel.isConnected) {
                    window.clearInterval(clock);
                    return;
                }
                const bounds = strip.getBoundingClientRect();
                if (!playing || document.hidden || bounds.bottom <= 0 || bounds.top >= window.innerHeight
                    || strip.matches(':focus-within') || (canHover.matches && strip.matches(':hover'))) {
                    postpone();
                    return;
                }
                if (performance.now() >= nextAt) move(1);
            }, 500);
        }

        function bindHome() {
            const sections = document.querySelectorAll('.oh-pair .oh-tiles');
            const pictures = new Map([['Atlas','h_atlas'],['Désert','h_desert'],['Nord','h_nord'],
                ['Villes impériales','h_villes'],['Côte Atlantique','h_cote']]);
            const regions = new Map(trips.filter(t=>t.record.details.regionKey).map(t=>[t.regionKey,t]));
            const ordered = [...new Set([...pictures.keys(),...regions.keys()])].filter(key=>regions.has(key));
            if (sections[0]) {
                sections[0].innerHTML = ohTiles(ordered.map(key=>{
                    const trip=regions.get(key);
                    return [pictures.get(key)||trip.photo,esc(trip.region),'#trips/'+encodeURIComponent(key)];
                }));
                sections[0].parentElement.hidden = ordered.length===0;
            }
            if (sections[1]) {
                sections[1].parentElement.hidden = !experiences.length;
                sections[1].innerHTML = ohTiles(experiences.slice(0,4).map(item => [
                    item.photo, esc(item.name), '#experience/' + encodeURIComponent(item.id),
                ]));
            }
            const homeArticles = document.querySelector('.oh-articles');
            if (homeArticles && !articles.length) {
                const columns = homeArticles.closest('.oh-low');
                homeArticles.parentElement.remove();
                if (columns) columns.style.gridTemplateColumns = 'minmax(0, 1fr)';
            }
            else if (homeArticles) homeArticles.innerHTML = articles.slice(0,3).map(item => `<a class="oh-article"
                href="#article/${encodeURIComponent(item.id)}">${img(item.photo,item.name)}<div>
                <small>${esc(item.region)}</small><h3>${esc(item.name)}</h3></div></a>`).join('');
            const homeFaq = document.querySelector('.oh-faq');
            if (homeFaq) homeFaq.innerHTML = faq.slice(0,4).map(item=>
                `<details><summary>${esc(item[1])}</summary><p>${esc(item[2])}</p></details>`).join('');
            const homeReviews = document.querySelector('.oh-review');
            if (homeReviews) {
                const {samples, reviewTitle, reviewLabel, previous, next} = live.homeReviews;
                const approved = live.reviews;
                const cards = [
                    ...approved.map(review => ({
                        type: 'verified', label: reviewLabel, rating: review.rating,
                        title: review.trip, body: review.comment, photo: review.photo,
                    })),
                    ...samples.slice(approved.length).map(card => ({ ...card, type: 'sample' })),
                ];
                const carousel = homeReviews.parentElement;
                if (!cards.length) {
                    const columns = carousel.closest('.oh-pair');
                    carousel.remove();
                    if (columns) columns.style.gridTemplateColumns = 'minmax(0, 1fr)';
                    return;
                }
                const heading = carousel.querySelector('.oh-heading h2');
                heading.id = 'orion-home-reviews-title';
                heading.textContent = reviewTitle;
                const pairs = [cards.slice(0,2), cards.slice(2)].filter(pair => pair.length);
                if (pairs.length > 1) heading.parentElement.insertAdjacentHTML('beforeend', `
                    <div class="orion-home-review-controls">
                        <button type="button" data-review-move="-1" aria-label="${esc(previous)}"><span aria-hidden="true">‹</span></button>
                        <button type="button" data-review-motion><span aria-hidden="true"></span></button>
                        <button type="button" data-review-move="1" aria-label="${esc(next)}"><span aria-hidden="true">›</span></button>
                    </div>`);
                carousel.classList.add('orion-home-review-carousel');
                const renderCard = card => `
                    <article class="orion-home-review-card" data-review-source="${card.type}">
                        <div class="orion-home-review-profile">
                            ${card.photo ? `<img class="orion-home-review-photo" src="${esc(card.photo)}" alt="" loading="lazy" decoding="async" width="52" height="52">`
                                : `<span class="orion-home-review-photo" aria-hidden="true">${esc(card.title.trim().slice(0,1))}</span>`}
                            <div class="orion-home-review-author">
                                ${card.label ? `<span class="orion-home-review-label">${esc(card.label)}</span>` : ''}
                                <h3 dir="auto">${esc(card.title)}</h3>
                                <span class="orion-home-review-rating" dir="ltr"><span aria-hidden="true">★</span> ${esc(card.rating)}/5</span>
                            </div>
                        </div>
                        ${card.body ? `<p dir="auto">${esc(card.body)}</p>` : ''}
                    </article>`;
                homeReviews.outerHTML = `
                    <div class="orion-home-review-strip"${pairs.length > 1 ? ' tabindex="0"' : ''} role="region" aria-labelledby="orion-home-reviews-title">
                        ${pairs.map(pair => `<div class="orion-home-review-pair">${pair.map(renderCard).join('')}</div>`).join('')}
                    </div>`;
                if (pairs.length > 1) bindReviewCarousel(carousel,live.homeReviews);
            }
        }

        function bindTrip(trip) {
            if (!trip) return;
            const data = trip.record;
            const timeline = document.querySelector('.timeline');
            const dayRows = [...timeline?.querySelectorAll('.day') || []];
            const savedDays = data.program.filter(day => day.title.trim() || day.desc.trim());
            const programmeNotice = '<p class="notice">Programme détaillé à confirmer avec notre équipe.</p>';
            if (timeline && !savedDays.length) {
                timeline.innerHTML = programmeNotice;
            } else if (timeline && dayRows.length) {
                while (dayRows.length < Math.min(trip.days,365)) {
                    const clone = dayRows[0].cloneNode(true);
                    clone.querySelector('.day-num').textContent = 'Jour ' + (dayRows.length + 1);
                    clone.querySelector('h3').textContent = 'Programme';
                    clone.querySelector('p').textContent = 'Programme détaillé à confirmer avec notre équipe.';
                    timeline.append(clone);
                    dayRows.push(clone);
                }
                const renderedDays = new Set();
                for (const day of savedDays) {
                    const row = dayRows[day.number-1];
                    if (!row) continue;
                    renderedDays.add(row);
                    row.querySelector('h3').textContent = day.title || 'Programme';
                    row.querySelector('p').textContent = day.desc || 'Programme détaillé à confirmer avec notre équipe.';
                    const picture = row.querySelector('img');
                    const key = asset('public_day_' + trip.id + '_' + day.number, day.photo, '');
                    if (picture) {
                        picture.src = key ? A[key] : data.gallery[(day.number-1)%data.gallery.length]?.url || A[trip.photo];
                        picture.alt = day.title || trip.name;
                    }
                }
                for (const row of dayRows) {
                    if (!renderedDays.has(row)) row.remove();
                }
                if (renderedDays.size < trip.days) timeline.insertAdjacentHTML('beforeend', programmeNotice);
            }
            const gallery = document.querySelector('.detail-main .gallery');
            const photos = data.gallery.length ? data.gallery : data.photos;
            if (gallery && !photos.length) gallery.closest('section').hidden=true;
            if (gallery && photos.length) {
                gallery.innerHTML = photos.map((photo,index) => {
                    const key = asset('public_gallery_' + trip.id + '_' + index,photo.url,'');
                    return key ? `<button type="button" data-photo="${key}" aria-label="Agrandir la photo">${img(key,photo.label)}</button>` : '';
                }).join('');
            }
            const sections = [...document.querySelectorAll('.detail-main > section')];
            const logistics = sections.find(section => section.querySelector('h2')?.textContent.includes('Hébergement & transport'));
            const lodging = logistics?.querySelectorAll('.panel p');
            if (data.details.hotel && lodging?.[0]) lodging[0].textContent = data.details.hotel;
            if (data.details.transport && lodging?.[1]) lodging[1].textContent = data.details.transport;
            const practical = sections.find(section => section.querySelector('h2')?.textContent.includes('Informations pratiques'));
            if (data.details.practical && practical) practical.querySelector('.notice').textContent = data.details.practical;
            if (data.reviews.length) {
                document.querySelector('.detail-main')?.insertAdjacentHTML('beforeend', `<section>${rHeading('Avis voyageurs')}
                    ${reviewsHtml(data.reviews)}</section>`);
            }
        }

        return function bindContent(currentTrip) {
            if (state.route === 'home') bindHome();
            applyPresentation();
            if (state.route === 'trip') bindTrip(currentTrip);
            if (state.route === 'story' && content.about?.trim()) {
                const panel = document.querySelector('#storyIntro > div:first-child');
                if (panel) {
                    const heading = panel.querySelector('h2');
                    const body = document.createElement('p');
                    body.className = 'orion-public-copy';
                    body.textContent = content.about;
                    panel.replaceChildren(...(heading ? [heading] : []),body);
                }
            }
            if (state.route === 'home' || state.route === 'blog') {
                for (const link of document.querySelectorAll('#main a[href^="#article/"]')) {
                    const url = articleUrls.get(link.getAttribute('href'));
                    if (url) link.href = url;
                }
                for (const label of document.querySelectorAll('.r-article-copy small')) {
                    if (label.textContent.includes('Article exemple')) label.textContent = 'Journal Orion';
                }
            }
            if (state.route === 'destination' || state.route === 'experience') {
                const place = (state.route === 'destination' ? dest : experiences).find(item => item.id === state.id);
                const grid = document.querySelector('#main .grid.three');
                if (grid && place) {
                    const results = trips.filter(trip => state.route === 'destination'
                        ? (trip.record.destinationSlug === place.id || (!!place.destinationKey && trip.record.destinationKey === place.destinationKey))
                        : trip.experiences.includes(place.id));
                    grid.innerHTML = results.map(tripCard).join('') || '<p>Aucun voyage associé pour le moment.</p>';
                }
            }
            document.querySelectorAll('.oh-footer-grid, .footer-grid').forEach(footer => {
                const titles = [...footer.querySelectorAll('h3')];
                const navigation = titles.find(node => node.textContent.includes('Liens rapides'))?.parentElement;
                if (navigation) navigation.insertAdjacentHTML('beforeend',
                    `<a href="${esc(live.config.tailoredUrl)}">Voyage sur mesure</a><a href="${esc(live.config.groupsUrl)}">Groupes &amp; entreprises</a>`);
            });
            fitFooter();
            for (const link of document.querySelectorAll('#main a')) {
                if (link.textContent.toLocaleLowerCase('fr').includes('sur mesure')) {
                    link.href = live.config.tailoredUrl;
                }
            }
        };
    };
})();
