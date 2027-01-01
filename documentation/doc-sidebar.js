// Shared sidebar + heading-anchor helpers. Each doc page builds its own tree
// and calls renderDocSidebar() once its content is in the DOM.

window.docSlugify = function (s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

// Gives a heading an id and wraps its text in a self-link (so copy-link works).
window.addHeadingAnchor = function (headingEl, id) {
    headingEl.id = id;
    const text = headingEl.textContent;
    headingEl.textContent = '';
    const a = document.createElement('a');
    a.href = '#' + id;
    a.className = 'heading-link';
    a.textContent = text;
    headingEl.appendChild(a);
};

window.renderDocSidebarSwitcher = function (mountEl, labelText, options, selectedValue, onChange) {
    const wrap = document.createElement('div');
    wrap.className = 'doc-sidebar-switcher';

    const label = document.createElement('span');
    label.className = 'doc-sidebar-switcher-label';
    label.textContent = labelText;
    wrap.appendChild(label);

    const dropdown = document.createElement('div');
    dropdown.className = 'doc-sidebar-dropdown';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'doc-sidebar-dropdown-trigger';
    trigger.id = 'doc-sidebar-dropdown-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', labelText);
    dropdown.appendChild(trigger);

    const list = document.createElement('div');
    list.className = 'doc-sidebar-dropdown-list';
    list.id = 'doc-sidebar-dropdown-list';
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-labelledby', trigger.id);
    dropdown.appendChild(list);
    wrap.appendChild(dropdown);
    mountEl.appendChild(wrap);

    let selected = options.find(function (option) { return option.value === selectedValue; }) || options[0];
    let optionButtons = [];

    function close() {
        dropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
    }

    function open() {
        dropdown.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        const selectedButton = optionButtons.find(function (button) {
            return button.getAttribute('aria-selected') === 'true';
        });
        if (selectedButton) selectedButton.focus();
    }

    function choose(option) {
        const changed = selected.value !== option.value;
        selected = option;
        trigger.querySelector('.doc-sidebar-dropdown-value').textContent = option.label;
        optionButtons.forEach(function (button) {
            button.setAttribute('aria-selected', String(button.dataset.value === option.value));
        });
        close();
        trigger.focus();
        if (changed) onChange(option.value);
    }

    const value = document.createElement('span');
    value.className = 'doc-sidebar-dropdown-value';
    trigger.appendChild(value);
    const chevron = document.createElement('span');
    chevron.className = 'doc-sidebar-dropdown-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '\u25be';
    trigger.appendChild(chevron);
    value.textContent = selected.label;

    optionButtons = options.map(function (option) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'doc-sidebar-dropdown-option';
        button.setAttribute('role', 'option');
        button.setAttribute('aria-selected', String(option.value === selected.value));
        button.dataset.value = option.value;
        button.textContent = option.label;
        button.addEventListener('click', function () { choose(option); });
        button.addEventListener('keydown', function (event) {
            const index = optionButtons.indexOf(button);
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const direction = event.key === 'ArrowDown' ? 1 : -1;
                optionButtons[(index + direction + optionButtons.length) % optionButtons.length].focus();
            } else if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault();
                optionButtons[event.key === 'Home' ? 0 : optionButtons.length - 1].focus();
            } else if (event.key === 'Escape') {
                event.preventDefault();
                close();
                trigger.focus();
            }
        });
        list.appendChild(button);
        return button;
    });

    trigger.addEventListener('click', function () {
        if (dropdown.classList.contains('open')) close();
        else open();
    });
    trigger.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            open();
        }
    });
    document.addEventListener('click', function (event) {
        if (!dropdown.contains(event.target)) close();
    });
};

// Set by renderDocSidebar() once the mobile drawer exists on this page.
let closeMobileDrawer = function () {};

function goToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    // If the mobile drawer's history entry is on top, replace it with the section
    // hash so closing via a link doesn't leave a dangling Back step; otherwise add
    // a normal history entry for the section.
    if (history.state && history.state.docDrawer) {
        history.replaceState(null, '', '#' + id);
    } else {
        history.pushState(null, '', '#' + id);
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeMobileDrawer();
}

// Single shared modal, reused for every expandable group.
let modalEl = null;
function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'doc-sidebar-modal-backdrop';
    modalEl.innerHTML =
        '<div class="doc-sidebar-modal">' +
            '<button type="button" class="doc-sidebar-modal-close" aria-label="Close">&times;</button>' +
            '<h4 class="doc-sidebar-modal-title"></h4>' +
            '<ul class="doc-sidebar-modal-list"></ul>' +
        '</div>';
    document.body.appendChild(modalEl);
    modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closeModal();
    });
    modalEl.querySelector('.doc-sidebar-modal-close').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });
    return modalEl;
}
function closeModal() {
    if (modalEl) modalEl.classList.remove('open');
}
function openModal(node) {
    const el = ensureModal();
    el.querySelector('.doc-sidebar-modal-title').textContent = node.label;
    const list = el.querySelector('.doc-sidebar-modal-list');
    list.innerHTML = '';
    node.children.forEach(function (child) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + child.id;
        a.textContent = child.label;
        a.addEventListener('click', function (e) {
            e.preventDefault();
            goToSection(child.id);
            closeModal();
        });
        li.appendChild(a);
        list.appendChild(li);
    });
    el.classList.add('open');
}

// tree: array of { label, id, children?: [{ label, id }] }
window.renderDocSidebar = function (mountEl, tree) {
    const nav = document.createElement('nav');
    nav.className = 'doc-sidebar-nav';
    const ul = document.createElement('ul');
    ul.className = 'doc-sidebar-list';

    const parentRows = [];
    const allLinks = [];
    const targets = [];

    tree.forEach(function (node) {
        const li = document.createElement('li');
        li.className = 'doc-sidebar-item';

        if (node.children && node.children.length) {
            const row = document.createElement('div');
            row.className = 'doc-sidebar-parent-row';
            row.tabIndex = 0;
            row.setAttribute('role', 'button');

            const label = document.createElement('span');
            label.textContent = node.label;
            const icon = document.createElement('i');
            icon.className = 'fa fa-angle-right';

            row.appendChild(label);
            row.appendChild(icon);
            row.addEventListener('click', function () { openModal(node); });
            row.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(node);
                }
            });

            li.appendChild(row);
            parentRows.push({ row: row, childIds: node.children.map(function (c) { return c.id; }) });

            node.children.forEach(function (child) {
                const el = document.getElementById(child.id);
                if (el) targets.push({ el: el, row: row });
            });
        } else {
            const a = document.createElement('a');
            a.href = '#' + node.id;
            a.textContent = node.label;
            a.dataset.target = node.id;
            a.addEventListener('click', function (e) {
                e.preventDefault();
                goToSection(node.id);
            });
            li.appendChild(a);
            allLinks.push(a);

            const el = document.getElementById(node.id);
            if (el) targets.push({ el: el, link: a });
        }

        ul.appendChild(li);
    });

    nav.appendChild(ul);
    mountEl.appendChild(nav);

    // Keep docked desktop sidebars clear of the footer border at the bottom of the page.
    const sidebarEl = mountEl.classList.contains('doc-sidebar') ? mountEl : mountEl.closest('.doc-sidebar');
    if (sidebarEl) {
        const drawerMedia = window.matchMedia('(max-width: 1400px), (orientation: landscape) and (max-height: 500px)');
        const BASE_TOP = 120;
        const MIN_TOP = 92;
        const MARGIN = 20;

        function syncSidebarBounds() {
            if (drawerMedia.matches) {
                sidebarEl.style.top = '';
                sidebarEl.style.maxHeight = '';
                return;
            }
            const footer = document.querySelector('footer');
            const bottomLimit = footer
                ? Math.min(window.innerHeight - MARGIN, Math.floor(footer.getBoundingClientRect().top) - MARGIN)
                : window.innerHeight - MARGIN;
            const switcher = sidebarEl.querySelector('.doc-sidebar-switcher');
            const naturalHeight = (switcher ? switcher.offsetHeight : 0) + ul.scrollHeight;
            let top = BASE_TOP;
            if (BASE_TOP + naturalHeight > bottomLimit) {
                top = Math.max(MIN_TOP, bottomLimit - naturalHeight);
            }
            sidebarEl.style.top = top + 'px';
            sidebarEl.style.maxHeight = Math.max(160, bottomLimit - top) + 'px';
        }

        syncSidebarBounds();
        window.addEventListener('scroll', syncSidebarBounds, { passive: true });
        window.addEventListener('resize', syncSidebarBounds, { passive: true });
        window.addEventListener('load', syncSidebarBounds);
    }

    // Mobile: floating "Contents" button + backdrop that open the drawer.
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'doc-sidebar-mobile-toggle';
    toggleBtn.setAttribute('aria-label', 'Contents');
    toggleBtn.innerHTML = '<i class="fa fa-list"></i>';
    document.body.appendChild(toggleBtn);

    const backdrop = document.createElement('div');
    backdrop.className = 'doc-sidebar-backdrop';
    document.body.appendChild(backdrop);

    function openDrawer() {
        mountEl.classList.add('mobile-open');
        backdrop.classList.add('open');
        // History entry so the phone Back button closes the drawer (via the popstate
        // handler below) instead of navigating away from the page.
        history.pushState({ docDrawer: true }, '');
    }
    function closeDrawer(fromPopstate) {
        if (!mountEl.classList.contains('mobile-open')) return;
        mountEl.classList.remove('mobile-open');
        backdrop.classList.remove('open');
        // Balance the entry pushed on open. When Back closed the drawer the browser
        // already popped it (fromPopstate), so don't pop again.
        if (fromPopstate !== true && history.state && history.state.docDrawer) {
            history.back();
        }
    }
    closeMobileDrawer = closeDrawer;

    toggleBtn.addEventListener('click', function () {
        if (mountEl.classList.contains('mobile-open')) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });
    backdrop.addEventListener('click', function () { closeDrawer(); });

    // Phone/browser Back while the drawer is open: close it instead of leaving the
    // page. The pushed entry has already been popped by the browser.
    window.addEventListener('popstate', function () {
        if (mountEl.classList.contains('mobile-open')) closeDrawer(true);
    });

    // Highlight (never auto-open) the entry for the section in view.
    function clearActive() {
        allLinks.forEach(function (a) { a.classList.remove('active'); });
        parentRows.forEach(function (p) { p.row.classList.remove('active'); });
    }

    if (targets.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                const match = targets.find(function (t) { return t.el === entry.target; });
                if (!match) return;
                clearActive();
                if (match.link) match.link.classList.add('active');
                if (match.row) match.row.classList.add('active');
            });
        }, { rootMargin: '-10% 0px -75% 0px' });

        targets.forEach(function (t) { observer.observe(t.el); });
    }

    // On direct load with a hash, just highlight the relevant entry - do not open anything.
    if (location.hash) {
        const hash = location.hash.slice(1);
        const directLink = allLinks.find(function (a) { return a.dataset.target === hash; });
        if (directLink) directLink.classList.add('active');
        parentRows.forEach(function (p) {
            if (p.childIds.indexOf(hash) !== -1) p.row.classList.add('active');
        });

        const el = document.getElementById(hash);
        if (el) {
            requestAnimationFrame(function () {
                el.scrollIntoView({ block: 'start' });
            });
        }
    }
};
