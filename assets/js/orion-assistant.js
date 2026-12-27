{
    const widget = document.querySelector("[data-assistant]");
    if (widget) {
        const panel = widget.querySelector("[data-assistant-panel]");
        const launcher = widget.querySelector("[data-assistant-launcher]");
        const nudge = widget.querySelector("[data-assistant-nudge]");
        const top = widget.querySelector("[data-assistant-top]");
        const log = widget.querySelector("[data-assistant-log]");
        const welcome = log.querySelector("[data-assistant-welcome]");
        const prompts = widget.querySelector("[data-assistant-prompts]");
        const shortcuts = [...prompts.querySelectorAll("[data-assistant-shortcut]")];
        const form = widget.querySelector("[data-assistant-form]");
        const input = form.elements.message;
        const send = form.querySelector('button[type="submit"]');
        const fromHelp = widget.hasAttribute('data-assistant-from-help');
        const dismissKey = "orionAssistantGreetingDismissed";
        let nudgeDismissed = false;
        let pending = null;
        let context = null;

        try { nudgeDismissed = sessionStorage.getItem(dismissKey) === "1"; } catch (error) {}

        const dismissNudge = () => {
            nudgeDismissed = true;
            nudge.hidden = true;
            try { sessionStorage.setItem(dismissKey, "1"); } catch (error) {}
        };

        const syncTop = () => { top.hidden = !panel.hidden || window.scrollY < 460; };
        const setOpen = (open, restoreFocus = true) => {
            panel.hidden = !open;
            launcher.setAttribute("aria-expanded", String(open));
            launcher.setAttribute("aria-label", open ? launcher.dataset.closeLabel : launcher.dataset.openLabel);
            syncTop();
            if (open) {
                dismissNudge();
                panel.querySelector("h2").focus();
            } else if (restoreFocus) {
                (fromHelp ? document.getElementById('helpBtn') : launcher)?.focus();
            }
        };
        launcher.addEventListener("click", () => setOpen(panel.hidden));
        widget.querySelector("[data-assistant-nudge-open]").addEventListener("click", () => setOpen(true));
        widget.querySelector("[data-assistant-dismiss]").addEventListener("click", () => {
            dismissNudge();
            launcher.focus();
        });
        widget.querySelector("[data-assistant-close]").addEventListener("click", () => setOpen(false));
        if (fromHelp) {
            document.addEventListener('click', event => {
                if (!event.target.closest('[data-open-orion-assistant]')) return;
                document.getElementById('modal')?.close();
                setOpen(true);
            });
            window.addEventListener('hashchange', () => setOpen(false, false));
        }
        widget.addEventListener("keydown", event => {
            if (event.key === "Escape" && !panel.hidden) {
                event.preventDefault();
                setOpen(false);
            }
        });

        const atTop = () => {
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
            window.scrollTo({top: 0, behavior});
        };
        top.addEventListener("click", atTop);
        window.addEventListener("scroll", syncTop, {passive: true});

        const make = (tag, className, content) => {
            const element = document.createElement(tag);
            if (className) element.className = className;
            if (content) element.textContent = content;
            return element;
        };
        const toLatest = () => { log.scrollTop = log.scrollHeight; };
        const append = (content, className = "") => {
            const bubble = make("div", "orion-assistant-message" + className);
            bubble.append(make("p", "", content));
            log.append(bubble);
            toLatest();
            return bubble;
        };
        const link = (details, className) => {
            if (!details || typeof details.href !== "string" || typeof details.label !== "string") return null;
            let address;
            try { address = new URL(details.href, window.location.href); } catch (error) { return null; }
            const whatsApp = address.origin === "https://wa.me";
            if (address.origin !== window.location.origin && !whatsApp) return null;
            const anchor = make("a", className, details.label);
            anchor.href = address.href;
            if (whatsApp) {
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
            }
            return anchor;
        };
        let preferences = {};
        let suggestions = [];
        const openRequest = handoff => {
            const editor = widget.querySelector('[data-advice-template]').content.firstElementChild.cloneNode(true);
            const controls = editor.elements;
            const trips = handoff.trips;
            controls.submission.value = handoff.submission;
            controls.date.min = handoff.today;
            for (const key of ['date','travelers','budget']) controls[key].value = preferences[key] ?? '';
            for (const trip of trips) controls.trip_id.add(new Option(trip.title,String(trip.id)));
            const matches = trips.filter(t => t.key === preferences.destinationKey);
            const selected = matches.length === 1 ? matches[0] : trips.find(t =>
                suggestions.includes(t.id) && suggestions.length === 1 && (!matches.length || matches.includes(t)));
            controls.trip_id.value = selected ? String(selected.id) : '';
            controls.destination.value = (selected || matches[0])?.destination || '';
            controls.trip_id.onchange = () => {
                const trip = trips.find(t => String(t.id) === controls.trip_id.value);
                if (trip) controls.destination.value = trip.destination;
            };
            const done = () => {
                editor.remove();
                panel.removeAttribute('data-advising');
                input.focus({preventScroll:true});
                toLatest();
            };
            editor.querySelector('button[type=button]').onclick = done;
            editor.onsubmit = async event => {
                event.preventDefault();
                if (pending) return;
                const controller = new AbortController();
                pending = controller;
                const status = editor.querySelector('[role=status]');
                const body = new URLSearchParams(new FormData(editor));
                for (const control of controls) control.disabled = true;
                status.textContent = widget.dataset.busy;
                const timeout = setTimeout(()=>controller.abort(),15000);
                try {
                    const response = await demoRequest(form.action,{method:'POST',body,signal:controller.signal,credentials:'same-origin'});
                    const result = await response.json();
                    if (controller !== pending) return;
                    if (!response.ok || !result.sent) {
                        status.textContent = result.message || widget.dataset.error;
                        return;
                    }
                    done();
                    append(result.message);
                    context = null;
                    preferences = {};
                    suggestions = [];
                } catch {
                    if (controller === pending) status.textContent = widget.dataset.error;
                } finally {
                    clearTimeout(timeout);
                    if (pending === controller) pending = null;
                    for (const control of controls) control.disabled = false;
                }
            };
            panel.setAttribute('data-advising','');
            log.append(editor);
            controls.trip_id.focus({preventScroll:true});
        };
        const render = reply => {
            const bubble = append(reply.message);
            if (["fr", "ar", "en"].includes(reply.lang)) {
                bubble.lang = reply.lang;
                bubble.dir = reply.lang === "ar" ? "rtl" : "ltr";
            }
            for (const card of reply.cards || []) {
                const section = make("article", "orion-assistant-card");
                const title = make("h3", "", card.title);
                title.dir = "auto";
                const facts = make("p", "orion-assistant-card-facts", card.facts.join(" · "));
                facts.dir = "auto";
                const fare = make("p", "orion-assistant-card-fare");
                fare.append(make("bdi", "", card.fare));
                if (card.fareUnit) fare.append(make("span", "", card.fareUnit));
                const actions = make("div", "orion-assistant-card-actions");
                for (const action of [card.programme, card.action]) {
                    const anchor = link(action, "");
                    if (anchor) actions.append(anchor);
                }
                section.append(title, facts, fare, actions);
                bubble.append(section);
            }
            for (const details of reply.links || []) {
                const anchor = link(details, "orion-assistant-reply-link");
                if (anchor) bubble.append(anchor);
            }
            if (reply.context && typeof reply.context === "object") context = reply.context;
            for (const [key,value] of Object.entries(reply.preferences || {})) {
                if (value != null) preferences[key] = value;
            }
            if (reply.cards) suggestions = [...new Set(reply.cards.map(card => card.tripId))];
            if (reply.handoff) openRequest(reply.handoff);
            log.scrollTop = bubble.offsetTop - log.offsetTop;
        };
        const setPending = busy => {
            send.disabled = busy;
            for (const button of shortcuts) button.disabled = busy;
        };
        const query = async (question, shortcut = "") => {
            if (pending || !question.trim()) return;
            const controller = new AbortController();
            pending = controller;
            panel.setAttribute("data-assistant-conversation", "");
            setPending(true);
            const userMessage = append(question, " is-visitor");
            userMessage.dir = "auto";
            const wait = append(widget.dataset.busy, " is-busy");
            const body = new URLSearchParams(new FormData(form));
            body.set("message", shortcut ? "" : question);
            if (shortcut) body.set("shortcut", shortcut);
            if (context && !shortcut) body.set("context", JSON.stringify(context));
            const timeout = window.setTimeout(() => controller.abort(), 8000);
            try {
                const response = await demoRequest(form.action, {
                    method: "POST", body, signal: controller.signal, credentials: "same-origin",
                    headers: {Accept: "application/json"},
                });
                const reply = await response.json();
                if (typeof reply.message !== "string") throw new Error("Invalid assistant response");
                if (pending === controller) {
                    wait.remove();
                    render(reply);
                }
            } catch (error) {
                if (pending === controller) {
                    wait.remove();
                    append(widget.dataset.error);
                }
            } finally {
                window.clearTimeout(timeout);
                if (pending === controller) {
                    pending = null;
                    setPending(false);
                }
            }
        };
        form.addEventListener("submit", event => {
            event.preventDefault();
            const question = input.value.trim();
            if (pending || !question) return;
            void query(question);
            input.value = "";
            input.focus();
        });
        for (const button of shortcuts) {
            button.addEventListener("click", () => {
                panel.querySelector("h2").focus();
                void query(button.textContent.trim(), button.dataset.assistantShortcut);
            });
        }
        widget.querySelector("[data-assistant-reset]").addEventListener("click", () => {
            pending?.abort();
            pending = null;
            context = null;
            preferences = {};
            suggestions = [];
            panel.removeAttribute('data-advising');
            setPending(false);
            input.value = "";
            log.replaceChildren(welcome);
            panel.removeAttribute("data-assistant-conversation");
            log.scrollTop = 0;
        });
        widget.hidden = false;
        syncTop();
        window.setTimeout(() => {
            if (!fromHelp && !nudgeDismissed && panel.hidden && window.matchMedia("(min-width: 761px)").matches) nudge.hidden = false;
        }, 1400);
    }
}
