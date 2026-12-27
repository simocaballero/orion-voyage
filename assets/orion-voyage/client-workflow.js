(() => {
    'use strict';
    window.orionClientWorkflow = function (live, redraw, resolveTripSlug) {
        const endpoint = new URL(live.config.clientUrl);
        const minPasswordLength = live.config.clientPasswordMinLength;
        endpoint.searchParams.set('format','json');
        endpoint.searchParams.set('lang', live.lang);
        let client = null;
        let loading = null;
        let notice = '';
        let pending = false;
        let savingFavorite = false;
        let importing = null;
        let bookingToReopen = null;
        let lastBoundRoute = '';
        const defaultAccount = accountPage;
        const tripPrefix = 'trip:';
        const favoriteKey = key => key.startsWith(tripPrefix) ? tripPrefix + resolveTripSlug(key.slice(tripPrefix.length)) : key;

        function guestFavorites() {
            try {
                const stored = JSON.parse(localStorage.getItem('orion-demo-favs') || '[]');
                return Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : [];
            } catch { return []; }
        }

        function paintFavorites() {
            const marked = new Set(state.favs.map(favoriteKey));
            document.querySelectorAll('[data-fav]').forEach(button => {
                const saved = marked.has(favoriteKey(button.dataset.fav));
                button.classList.toggle('on', saved);
                button.textContent = saved ? '♥' : '♡';
                button.setAttribute('aria-pressed', String(saved));
            });
        }

        function applyClient(result) {
            client = result;
            syncFavoriteButtons(guestFavorites());
            paintAccountEntry();
        }

        function paintAccountEntry() {
            const button = document.querySelector('.orion-login[data-action="login"]');
            if (!button || !client?.accountLabel) return;
            const icon = button.querySelector('svg');
            button.replaceChildren(...(icon ? [icon] : []), document.createTextNode(client.accountLabel));
        }

        function syncFavoriteButtons(local) {
            state.favs = client?.account
                ? [...(client.contentFavorites || []), ...(client.favorites || []).map(slug => tripPrefix + slug)]
                : local;
            paintFavorites();
        }

        async function load(refresh = false) {
            if (client && !refresh) return client;
            if (!loading) loading = demoRequest(endpoint, { credentials:'same-origin' }).then(async response => {
                if (!response.ok) return null;
                applyClient(await response.json());
                return client;
            }).catch(()=>null).finally(()=>{loading=null;});
            return loading;
        }

        async function post(action, fields = {}) {
            const session = await load();
            if (!session?.csrf) throw new Error('Le service est momentanément indisponible.');
            const response = await demoRequest(endpoint, { method:'POST', credentials:'same-origin',
                body:new URLSearchParams({ ...fields, action, csrf_token:session.csrf }) });
            let result;
            try { result = await response.json(); }
            catch { throw new Error('Rechargez la page et réessayez.'); }
            if (result.csrf) applyClient(result);
            if (!response.ok) {
                if (response.status === 401) applyClient(null);
                throw new Error(result.error || 'La demande n’a pas abouti.');
            }
            return result;
        }

        function importGuestFavorites() {
            if (importing) return importing;
            const tripKeys = guestFavorites().filter(key => key.startsWith(tripPrefix));
            const slugs = tripKeys.map(key => resolveTripSlug(key.slice(tripPrefix.length)));
            const content = guestFavorites().filter(key => /^(article|destination|experience):/.test(key));
            if (!client?.account || (!slugs.length && !content.length)) return Promise.resolve(false);
            importing = post('import_favorites', { slugs: JSON.stringify(slugs), content:JSON.stringify(content) }).then(result => {
                const transferred = new Set([...tripKeys.filter(key=>result.favorites.includes(favoriteKey(key).slice(tripPrefix.length))),...result.contentFavorites]);
                const local = guestFavorites().filter(key => !transferred.has(key));
                try { localStorage.setItem('orion-demo-favs', JSON.stringify(local)); } catch {}
                syncFavoriteButtons(local);
                return true;
            }).catch(() => false).finally(() => { importing = null; });
            return importing;
        }

        accountPage = function () {
            const view = document.createElement('template');
            view.innerHTML = defaultAccount();
            const panel = view.content.querySelector('.account-panel');
            if (client?.account && client.hub) {
                const stage = view.content.querySelector('.account-stage');
                stage.classList.add('orion-hub-stage');
                stage.innerHTML = client.hub;
                const tab = ['reservations','favoris','compte'].includes(state.id) ? state.id : 'overview';
                for (const link of stage.querySelectorAll('[data-hub-tab]')) {
                    if (link.dataset.hubTab === tab) link.setAttribute('aria-current','page');
                    else link.removeAttribute('aria-current');
                }
                for (const section of stage.querySelectorAll('[data-hub-section]')) section.hidden = section.dataset.hubSection !== tab;
                const output = stage.querySelector('#accountFeedback');
                output.textContent = notice;
                output.hidden = !notice;
                notice = '';
                if (bookingToReopen) {
                    const details = stage.querySelector(`[data-hub-section="${tab}"] [data-hub-booking="${bookingToReopen}"]`);
                    if (details) details.open = true;
                    bookingToReopen = null;
                }
                return view.innerHTML;
            }
            const form = view.content.querySelector('#accountForm');
            form.method = 'post';
            const status = form.querySelector('#accountFeedback');
            status.textContent = notice || client?.error || '';
            if (state.id === 'forgot' && client?.mailEnabled === false) {
                const submit = form.querySelector('button[type="submit"],.account-submit');
                if (submit) {
                    submit.disabled = true;
                    submit.setAttribute('disabled','');
                }
                status.textContent = client.mailUnavailable;
                status.hidden = false;
                status.removeAttribute('hidden');
            }
            panel.querySelector('.account-note').textContent = 'Retrouvez vos réservations dans votre espace voyageur.';
            const email = form.querySelector('#accountEmail');
            if (!['forgot', 'confirm'].includes(state.id)) {
                if (!form.querySelector('#accountName')) {
                    email.closest('.account-field').insertAdjacentHTML('beforebegin', accountField('accountName', ac().name, 'text', loginIcon));
                }
                const name = form.querySelector('#accountName');
                name.name = 'name';
                name.autocomplete = 'name';
                name.maxLength = 100;
                name.required = true;
                for (const id of ['accountName','accountEmail','accountPass']) {
                    form.querySelector('label[for="' + id + '"]')?.insertAdjacentHTML('beforeend',
                        '<span class="client-required-mark" aria-hidden="true">*</span>');
                }
            }
            email.name = 'email';
            email.maxLength = 255;
            email.required = true;
            email.autocomplete = 'username';
            try { email.value = localStorage.getItem('orion-demo-remembered') || ''; } catch {}
            email.setAttribute('value',email.value);
            const password = form.querySelector('#accountPass');
            if (password) password.autocomplete = state.id === 'register' ? 'new-password' : 'current-password';
            const confirmation = form.querySelector('#accountConfirm');
            if (confirmation) {
                confirmation.autocomplete = 'new-password';
                confirmation.minLength = minPasswordLength;
                confirmation.required = true;
                form.querySelector('label[for="accountConfirm"]')?.insertAdjacentHTML('beforeend',
                    '<span class="client-required-mark" aria-hidden="true">*</span>');
                const terms = form.querySelector('.account-remember');
                if (terms) {
                    const link = document.createElement('a');
                    link.href = '#legal';
                    link.target = '_blank';
                    link.rel = 'noopener';
                    link.textContent = ({fr:'J’accepte les conditions d’utilisation.', ar:'أوافق على شروط الاستخدام.', en:'I accept the terms of use.'})[live.lang];
                    terms.replaceChildren(terms.querySelector('input'), ' ', link);
                }
            }
            if (state.id === 'register' && password) password.minLength = minPasswordLength;
            form.querySelector('.account-remember input')?.removeAttribute('checked');
            if (state.id === 'confirm') {
                const reset = client?.challenge === 'forgot';
                form.innerHTML = `<h2>Vérifier le code</h2><p class="account-explain">Saisissez le code de vérification reçu.</p>
                    ${accountField('accountCode','Code de vérification','text',lockIcon)}
                    ${reset ? accountField('accountNewPass','Nouveau mot de passe','password',lockIcon) : ''}
                    <button class="account-submit" type="submit">Valider</button>
                    <p id="accountFeedback" class="account-feedback" role="status">${esc(notice)}</p>`;
                const code = form.querySelector('#accountCode');
                code.inputMode = 'numeric';
                code.autocomplete = 'one-time-code';
                code.maxLength = 6;
                if (reset) {
                    const nextPassword = form.querySelector('#accountNewPass');
                    nextPassword.minLength = minPasswordLength;
                    nextPassword.autocomplete = 'new-password';
                }
                panel.querySelector('.account-divider')?.remove();
                panel.querySelector('.account-social')?.remove();
            }
            return view.innerHTML;
        };

        function feedback(text, error = false) {
            const output = document.querySelector('#accountFeedback');
            if (output) {
                output.textContent = text;
                output.hidden = !text;
                output.dataset.error = String(error);
            }
        }

        document.addEventListener('submit', async event => {
            const form = event.target;
            if (form.hasAttribute('data-client-hub-form')) {
                event.preventDefault();
                event.stopImmediatePropagation();
                const submitter = event.submitter || form.querySelector('button[name="action"]');
                const action = submitter?.value;
                if (!action || pending || live.preview) return;
                if (action === 'cancel_account_booking' && !window.confirm(orionText('Envoyer une demande d’annulation à l’équipe Orion Voyage ?'))) return;
                pending = true;
                const fields = Object.fromEntries(new FormData(form));
                submitter.disabled = true;
                try {
                    const result = await post(action, fields);
                    notice = result.notice || '';
                    if (/^\d+$/.test(fields.booking_id || '')) bookingToReopen = fields.booking_id;
                    if (!result.account && state.id) go('login');
                    else redraw();
                } catch (error) {
                    if (!client?.account) redraw();
                    feedback(error.message, true);
                } finally {
                    pending = false;
                    submitter.disabled = false;
                }
                return;
            }
            if (form.id !== 'accountForm') return;
            event.preventDefault();
            event.stopImmediatePropagation();
            if (live.preview) return feedback('Aucun envoi en mode aperçu.');
            if (pending) return;
            const value = id => form.querySelector('#' + id)?.value || '';
            const action = ({register:'create_account',forgot:'forgot_password',confirm:'confirm_account'})[state.id] || 'account_login';
            const email = value('accountEmail');
            const remember = action === 'account_login' && form.querySelector('.account-remember input')?.checked;
            pending = true;
            feedback('Vérification en cours…');
            try {
                const result = await post(action, {
                    email, name:value('accountName'), password:value(action === 'confirm_account' ? 'accountNewPass' : 'accountPass'),
                    terms:action === 'create_account' && form.querySelector('.account-remember input')?.checked ? '1' : '0',
                    confirmation:value('accountConfirm'), code:value('accountCode'),
                });
                if (action === 'account_login') {
                    try {
                        if (remember) void 0;
                        else localStorage.removeItem('orion-demo-remembered');
                    } catch {}
                }
                if (result.account) await importGuestFavorites();
                notice = result.notice || '';
                if (state.route === 'login') {
                    const mode = result.mode === 'login' ? '' : result.mode;
                    if (mode === state.id) redraw();
                    else go('login',mode);
                }
            } catch (error) {
                feedback(error.message, true);
            } finally { pending = false; }
        },true);

        document.addEventListener('click', async event => {
            const favorite = event.target.closest('[data-fav]');
            if (favorite && !live.preview) {
                event.preventDefault();
                event.stopImmediatePropagation();
                if (savingFavorite) return;
                savingFavorite = true;
                favorite.disabled = true;
                const key = favoriteKey(favorite.dataset.fav);
                try {
                    const session = await load();
                    if (session?.account) {
                        await importGuestFavorites();
                        await post('set_favorite', { slug: key.startsWith(tripPrefix) ? key.slice(tripPrefix.length) : key, favorite: state.favs.includes(key) ? '0' : '1' });
                    } else {
                        const current = guestFavorites();
                        const local = current.some(id => favoriteKey(id) === key)
                            ? current.filter(id => favoriteKey(id) !== key) : [...current, key];
                        try { localStorage.setItem('orion-demo-favs', JSON.stringify(local)); } catch {}
                        syncFavoriteButtons(local);
                    }
                } catch (error) {
                    favorite.title = error.message;
                } finally {
                    savingFavorite = false;
                    favorite.disabled = false;
                }
                return;
            }
            const button = event.target.closest('[data-account-social]');
            if (!button) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            if (live.preview) return feedback('Aucun envoi en mode aperçu.');
            const session = await load();
            if (button.dataset.accountSocial !== 'Google' || !session?.google) {
                feedback('Cette connexion est momentanément indisponible.');
                return;
            }
            const link = new URL(live.config.clientUrl);
            link.searchParams.set('google','start');
            link.searchParams.set('return','site');
            location.assign(link.href);
        },true);

        return {
            bind() {
                const enteredAccount = state.route === 'login' && lastBoundRoute !== 'login';
                lastBoundRoute = state.route;
                paintAccountEntry();
                if (live.preview || (!['login','reserve'].includes(state.route) && !document.querySelector('[data-fav]'))) return;
                paintFavorites();
                const hideEmailForAccount = account => {
                    const field = document.getElementById('rEmail');
                    if (!field || !account) return;
                    field.disabled = true;
                    field.parentElement.hidden = true;
                };
                const refresh = enteredAccount && Boolean(client?.account);
                if (client && !refresh) return hideEmailForAccount(client.account);
                if (loading) return;
                load(refresh).then(async result=>{
                    hideEmailForAccount(result?.account);
                    if (result?.account) await importGuestFavorites();
                    if (state.route === 'login' && (result?.account || result?.error || state.id==='confirm')) redraw();
                });
            },
            async submitBooking(action,fields) {
                const session = await load();
                if (session?.account) {
                    const result = await post(action,fields);
                    client = null;
                    return { ...result, trackedInAccount:true };
                }
                const response = await demoRequest(live.config.api + '?action=' + action + '&lang=' + state.lang, {
                    method:'POST', credentials:'same-origin',
                    body:new URLSearchParams({ ...fields, csrf_token:live.csrf }),
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || 'La demande n’a pas abouti.');
                return result;
            },
        };
    };
})();
