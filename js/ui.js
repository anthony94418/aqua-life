const UI = {
    modalAnimalGroup: 'Todos',

    toast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const icons = {
            success: 'fa-circle-check',
            error: 'fa-circle-xmark',
            warning: 'fa-triangle-exclamation',
            info: 'fa-droplet'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${icons[type] || icons.info}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(20px)';
            toast.style.transition = '0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    },

    openModal(title, htmlContent) {
        const overlay = document.getElementById('modal-overlay');
        const titleEl = document.getElementById('modal-title');
        const bodyEl = document.getElementById('modal-body');
        if (!overlay || !titleEl || !bodyEl) return;

        titleEl.innerHTML = title;
        bodyEl.innerHTML = htmlContent;
        overlay.classList.remove('hidden');
    },

    closeModal() {
        const overlay = document.getElementById('modal-overlay');
        if (overlay) overlay.classList.add('hidden');
    },

    openAvatarPickerModal(filterGroup = 'Todos') {
        const user = Store.getCurrentUser();
        if (!user) return;
        this.modalAnimalGroup = filterGroup;

        const groups = ['Todos', 'Andes Cusco', 'Vida Acuática', 'Bosque & Selva', 'Fauna Global'];
        const list = filterGroup === 'Todos'
            ? AquaAvatars.animals
            : AquaAvatars.animals.filter(a => a.group === filterGroup);

        const filterBar = `
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.85rem;">
                ${groups.map(g => `
                    <button type="button" class="btn btn-sm ${filterGroup === g ? 'btn-primary' : 'btn-neon-outline'}"
                            style="padding:0.25rem 0.65rem; font-size:0.74rem;"
                            onclick="UI.openAvatarPickerModal('${g}')">
                        ${g}
                    </button>
                `).join('')}
            </div>
        `;

        const gridHTML = list.map(a => `
            <button type="button" onclick="UI.applyUserAvatar('${a.id}')" title="${a.name} (${a.group})"
                    style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0.25rem; padding:0.55rem 0.35rem; border-radius:var(--radius-sm); border:1px solid rgba(255,255,255,0.1); background:${a.bg2}; color:var(--text-main); cursor:pointer;">
                <span style="font-size:1.85rem; line-height:1;">${a.emoji}</span>
                <span style="font-size:0.65rem; text-align:center; line-height:1.15; color:var(--text-muted);">${a.name}</span>
            </button>
        `).join('');

        this.openModal(
            `<i class="fa-solid fa-paw" style="color:var(--color-eco-green);"></i> Elige tu Animalito (${AquaAvatars.animals.length} especies)`,
            `
                <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:0.75rem;">
                    Selecciona un animalito para actualizar tu foto de perfil en todo AQUA LIFE:
                </p>
                ${filterBar}
                <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(88px, 1fr)); gap:0.55rem; max-height:360px; overflow-y:auto; padding-right:0.25rem;">
                    ${gridHTML}
                </div>
            `
        );
    },

    applyUserAvatar(animalId) {
        const db = Store.getData();
        const currentUser = Store.getCurrentUser();
        if (!currentUser) return;

        const animal = AquaAvatars.animals.find(a => a.id === animalId) || AquaAvatars.animals[0];
        const newUrl = AquaAvatars.getSvgUrl(animal);

        const targetUser = db.users.find(u => u.id === currentUser.id);
        if (targetUser) targetUser.avatar = newUrl;

        db.posts.forEach(p => {
            if (p.userId === currentUser.id) p.userAvatar = newUrl;
        });

        Store.saveData(db);
        this.closeModal();
        this.toast(`¡Avatar actualizado a ${animal.emoji} ${animal.name}!`, 'success');
        App.render();
    },

    getLevelInfo(xp) {
        const levels = AQUA_CONFIG.LEVELS;
        let current = levels[0];
        let next = levels[1] || null;

        for (let i = 0; i < levels.length; i++) {
            if (xp >= levels[i].minXP) {
                current = levels[i];
                next = levels[i + 1] || null;
            }
        }

        let progressPercent = 100;
        if (next) {
            const range = next.minXP - current.minXP;
            const gained = xp - current.minXP;
            progressPercent = Math.min(100, Math.max(0, Math.round((gained / range) * 100)));
        }

        return { current, next, progressPercent };
    },

    emptyState(icon, title, subtitle, actionHtml = '') {
        return `
            <div class="glass-card card-padding" style="text-align:center; padding:3rem 1.5rem;">
                <div style="font-size:2.5rem; color:var(--color-cyan); margin-bottom:1rem;">
                    <i class="fa-solid ${icon}"></i>
                </div>
                <h3 style="margin-bottom:0.4rem;">${title}</h3>
                <p style="color:var(--text-muted); max-width:460px; margin:0 auto 1.25rem;">${subtitle}</p>
                ${actionHtml}
            </div>
        `;
    },

    renderAppShell(activeRoute, pageTitle, innerContent) {
        const user = Store.getCurrentUser();
        const db = Store.getData();
        const unreadNotifs = db.notifications.filter(n => n.userId === user.id && !n.read).length;
        const levelInfo = this.getLevelInfo(user.xp);

        const navItems = [
            { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
            { id: 'challenges', label: 'Aqua Challenge', icon: 'fa-bullseye' },
            { id: 'gamification', label: 'Ranking & XP', icon: 'fa-trophy' },
            { id: 'league', label: 'Aqua League', icon: 'fa-shield-halved' },
            { id: 'rewards', label: 'Aqua Rewards', icon: 'fa-gift' },
            { id: 'community', label: 'Comunidad', icon: 'fa-users' },
            { id: 'aqua-ai', label: 'Aqua AI Assistant', icon: 'fa-robot' },
            { id: 'planet3d', label: 'Mapa 3D Cusco', icon: 'fa-map-location-dot' },
            { id: 'eco-impact', label: 'Eco Impact', icon: 'fa-chart-line' }
        ];

        if (user.role === 'admin') {
            navItems.push({ id: 'admin', label: 'Panel Admin', icon: 'fa-user-shield' });
        }

        return `
            <div class="app-shell">
                <aside class="sidebar" id="app-sidebar">
                    <div class="sidebar-header">
                        <div class="brand-logo" onclick="Router.navigate('landing')">
                            <div class="brand-icon"><i class="fa-solid fa-droplet"></i></div>
                            <span>AQUA <span style="color:var(--color-cyan)">LIFE</span></span>
                        </div>
                    </div>

                    <nav class="sidebar-nav">
                        ${navItems.map(item => `
                            <button class="nav-item ${activeRoute === item.id ? 'active' : ''}" 
                                    onclick="Router.navigate('${item.id}')">
                                <i class="fa-solid ${item.icon}"></i>
                                <span>${item.label}</span>
                            </button>
                        `).join('')}
                    </nav>

                    <div class="sidebar-footer">
                        <button class="nav-item" onclick="UI.openAvatarPickerModal()" style="color:var(--color-eco-green);">
                            <i class="fa-solid fa-paw"></i>
                            <span>Cambiar Animalito</span>
                        </button>
                        <button class="nav-item" onclick="AuthModule.logout()" style="color:var(--color-danger);">
                            <i class="fa-solid fa-right-from-bracket"></i>
                            <span>Cerrar Sesión</span>
                        </button>
                    </div>
                </aside>

                <div class="main-area">
                    <header class="topbar">
                        <div class="topbar-left">
                            <button class="btn-icon mobile-only" onclick="document.getElementById('app-sidebar').classList.toggle('open')">
                                <i class="fa-solid fa-bars"></i>
                            </button>
                            <h2 style="font-size:1.15rem; margin:0;">${pageTitle}</h2>
                        </div>

                        <div class="topbar-right">
                            <div class="xp-pill" title="Nivel ${levelInfo.current.level}: ${levelInfo.current.name}">
                                <i class="fa-solid fa-bolt"></i>
                                <span>${user.xp.toLocaleString()} XP</span>
                            </div>

                            <button class="btn-icon" style="position:relative;" onclick="Router.navigate('dashboard')" title="Notificaciones">
                                <i class="fa-solid fa-bell"></i>
                                ${unreadNotifs > 0 ? `<span style="position:absolute; top:-4px; right:-4px; background:var(--color-eco-green); color:var(--bg-deep); font-size:0.65rem; font-weight:700; width:17px; height:17px; border-radius:50%; display:grid; place-items:center;">${unreadNotifs}</span>` : ''}
                            </button>

                            <div class="user-chip" onclick="UI.openAvatarPickerModal()" title="Haz clic para cambiar tu animalito">
                                <img src="${user.avatar}" alt="${user.name}" style="width:36px; height:36px; border-radius:50%; object-fit:cover; flex-shrink:0;">
                                <div class="hide-mobile" style="line-height:1.2;">
                                    <div style="font-size:0.84rem; font-weight:600; white-space:nowrap;">${user.name}</div>
                                    <div style="font-size:0.7rem; color:var(--color-turquoise); white-space:nowrap;">Nvl ${levelInfo.current.level} • Cambiar avatar</div>
                                </div>
                            </div>
                        </div>
                    </header>

                    <main class="page-content">
                        ${innerContent}
                    </main>
                </div>
            </div>
        `;
    }
};