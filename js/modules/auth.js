const AuthModule = {
    activeTab: 'login',
    showPassword: false,
    selectedAnimalId: 'an01',
    animalFilterGroup: 'Todos',
    passwordStrength: { score: 5, label: 'Blindada', color: '#00E5C0', tips: [] },

    evaluatePassword(pwd) {
        const tips = [];
        let score = 0;

        if (pwd.length >= 8) score++; else tips.push('Mínimo 8 caracteres');
        if (/[A-Z]/.test(pwd)) score++; else tips.push('Al menos 1 letra MAYÚSCULA');
        if (/[a-z]/.test(pwd)) score++; else tips.push('Al menos 1 letra minúscula');
        if (/[0-9]/.test(pwd)) score++; else tips.push('Al menos 1 número');
        if (/[^A-Za-z0-9]/.test(pwd)) score++; else tips.push('Opcional: 1 símbolo (@, #, $, !)');

        const levels = [
            { label: 'Muy débil', color: '#FF5A79' },
            { label: 'Débil', color: '#FF5A79' },
            { label: 'Regular', color: '#FFD166' },
            { label: 'Buena', color: '#00CFFF' },
            { label: 'Fuerte', color: '#39E58C' },
            { label: 'Blindada', color: '#00E5C0' }
        ];

        this.passwordStrength = {
            score,
            label: levels[score].label,
            color: levels[score].color,
            tips
        };
    },

    updateStrengthUI(pwd) {
        this.evaluatePassword(pwd);
        const bar = document.getElementById('pwd-strength-bar');
        const label = document.getElementById('pwd-strength-label');
        const tipsBox = document.getElementById('pwd-strength-tips');

        if (bar) {
            bar.style.width = `${(this.passwordStrength.score / 5) * 100}%`;
            bar.style.background = this.passwordStrength.color;
        }
        if (label) {
            label.textContent = `Seguridad: ${this.passwordStrength.label}`;
            label.style.color = this.passwordStrength.color;
        }
        if (tipsBox) {
            tipsBox.innerHTML = this.passwordStrength.tips.length > 0
                ? `<i class="fa-solid fa-shield-halved"></i> Falta: ${this.passwordStrength.tips.join(' • ')}`
                : `<i class="fa-solid fa-circle-check"></i> Contraseña segura lista para cifrado SHA-256`;
        }
    },

    // Autocompleta automáticamente el correo mientras escribes el nombre
    autoSuggestEmailFromName(nameVal) {
        const emailInput = document.getElementById('reg-email');
        if (!emailInput) return;

        const cleanSlug = nameVal
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, '')
            .trim()
            .replace(/\s+/g, '.');

        if (cleanSlug) {
            const currentDomain = emailInput.value.includes('@')
                ? emailInput.value.split('@')[1]
                : 'aqualife.eco';
            emailInput.value = `${cleanSlug}@${currentDomain || 'aqualife.eco'}`;
        }
    },

    // Completa el dominio del correo con un clic
    applyEmailDomain(domain) {
        const emailInput = document.getElementById('reg-email');
        if (!emailInput) return;
        const prefix = emailInput.value.includes('@')
            ? emailInput.value.split('@')[0]
            : (emailInput.value.trim() || 'ecolider.cusco');
        emailInput.value = `${prefix}@${domain}`;
        emailInput.focus();
    },

    // Rellena solo el correo en el Login (manteniendo la contraseña privada)
    selectLoginEmail(email) {
        const emailInput = document.getElementById('login-email');
        const passInput = document.getElementById('login-password');
        if (emailInput) emailInput.value = email;
        if (passInput) {
            passInput.value = '';
            passInput.focus();
        }
        UI.toast(`Correo ${email} seleccionado. Ingresa tu contraseña privada.`, 'info');
    },

    render() {
        const db = Store.getData();
        const recentLogs = (db.auditLogs || []).slice(0, 5);

        return `
            <div style="min-height:100vh; display:flex; align-items:center; justify-content:center; padding:1.5rem 1rem; overflow-x:hidden;">
                <div class="container" style="max-width:1060px; width:100%;">
                    <div style="margin-bottom:1.25rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
                        <div class="brand-logo" onclick="Router.navigate('landing')">
                            <div class="brand-icon"><i class="fa-solid fa-droplet"></i></div>
                            <span>AQUA <span style="color:var(--color-cyan)">LIFE</span></span>
                        </div>
                        <button class="btn btn-neon-outline btn-sm" onclick="Router.navigate('landing')">
                            <i class="fa-solid fa-arrow-left"></i> Volver al Inicio
                        </button>
                    </div>

                    <div class="grid-2 glass-card" style="overflow:hidden; border:var(--border-glass-bright); align-items:stretch;">
                        <!-- Columna Izquierda: Seguridad Zero-Trust y Bitácora -->
                        <div style="min-width:0; padding:1.85rem; background:rgba(6, 17, 31, 0.88); border-right:var(--border-glass); display:flex; flex-direction:column; justify-content:space-between;">
                            <div style="min-width:0;">
                                <span class="badge badge-cyan" style="margin-bottom:0.75rem;">
                                    <i class="fa-solid fa-shield-halved"></i> ARQUITECTURA ZERO-TRUST
                                </span>
                                <h2 style="font-size:1.45rem; margin-bottom:0.5rem;">Protección Total de Cuentas</h2>
                                <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:1.15rem; line-height:1.45;">
                                    Los correos se autocompletan para agilizar tu ingreso, pero <strong>todas las contraseñas están cifradas con SHA-256</strong> y ocultas incluso para los administradores.
                                </p>

                                <div style="display:flex; flex-direction:column; gap:0.65rem; margin-bottom:1.25rem;">
                                    <div class="glass-card" style="padding:0.75rem 0.9rem; border-color:rgba(0,207,255,0.3);">
                                        <div style="font-size:0.82rem; font-weight:700; color:var(--color-cyan); margin-bottom:0.2rem;">
                                            <i class="fa-solid fa-lock"></i> Cifrado Irreversible SHA-256
                                        </div>
                                        <div style="font-size:0.77rem; color:var(--text-muted);">
                                            Tu contraseña se convierte en una huella criptográfica antes de guardarse en la base de datos.
                                        </div>
                                    </div>

                                    <div class="glass-card" style="padding:0.75rem 0.9rem; border-color:rgba(57,229,140,0.3);">
                                        <div style="font-size:0.82rem; font-weight:700; color:var(--color-eco-green); margin-bottom:0.2rem;">
                                            <i class="fa-solid fa-user-shield"></i> Supervisión sobre Administradores
                                        </div>
                                        <div style="font-size:0.77rem; color:var(--text-muted);">
                                            Crear un Administrador exige llave maestra y cada acción queda estampada en la bitácora de auditoría.
                                        </div>
                                    </div>
                                </div>

                                <!-- Bitácora de Auditoría -->
                                <div style="background:rgba(0,0,0,0.28); border:var(--border-glass); border-radius:var(--radius-sm); padding:0.75rem;">
                                    <div style="font-size:0.72rem; font-weight:700; color:var(--color-turquoise); margin-bottom:0.45rem; display:flex; justify-content:space-between;">
                                        <span><i class="fa-solid fa-eye"></i> BITÁCORA DE AUDITORÍA</span>
                                        <span>${db.users.length} cuentas activas</span>
                                    </div>
                                    <div style="display:flex; flex-direction:column; gap:0.35rem; max-height:135px; overflow-y:auto;">
                                        ${recentLogs.map(log => `
                                            <div style="font-size:0.71rem; color:var(--text-muted); border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.25rem;">
                                                <strong style="color:${log.role === 'admin' ? '#FFD166' : 'var(--color-cyan)'};">[${log.role.toUpperCase()}]</strong> ${log.actor}: ${log.action}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>

                            <div style="margin-top:1rem; padding-top:0.7rem; border-top:var(--border-glass); font-size:0.74rem; color:var(--text-muted); display:flex; justify-content:space-between;">
                                <span><i class="fa-solid fa-paw" style="color:var(--color-eco-green);"></i> ${AquaAvatars.animals.length} animalitos</span>
                                <span>Cusco, Perú</span>
                            </div>
                        </div>

                        <!-- Columna Derecha: Formularios -->
                        <div style="min-width:0; padding:1.85rem;">
                            <div style="display:flex; gap:0.5rem; margin-bottom:1.35rem; background:rgba(6,17,31,0.65); padding:0.35rem; border-radius:var(--radius-sm); border:var(--border-glass);">
                                <button type="button" class="btn btn-sm" style="flex:1; ${this.activeTab === 'login' ? 'background:var(--grad-primary); color:var(--bg-deep); font-weight:700;' : 'background:transparent; color:var(--text-muted);'}" onclick="AuthModule.switchTab('login')">
                                    Iniciar Sesión
                                </button>
                                <button type="button" class="btn btn-sm" style="flex:1; ${this.activeTab === 'register' ? 'background:var(--grad-primary); color:var(--bg-deep); font-weight:700;' : 'background:transparent; color:var(--text-muted);'}" onclick="AuthModule.switchTab('register')">
                                    Crear Cuenta Segura
                                </button>
                            </div>

                            ${this.activeTab === 'login' ? this.renderLoginForm(db.users) : this.renderRegisterForm(db.teams)}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderLoginForm(users) {
        return `
            <form onsubmit="AuthModule.handleLogin(event)">
                <h3 style="margin-bottom:0.3rem;">Iniciar Sesión</h3>
                <p style="color:var(--text-muted); font-size:0.86rem; margin-bottom:1.15rem;">
                    Selecciona o escribe tu correo (autocompletado) e ingresa tu contraseña privada.
                </p>

                <!-- Selector Rápido de Correos Registrados (Sin mostrar contraseñas) -->
                <div style="margin-bottom:1rem;">
                    <div style="font-size:0.73rem; color:var(--text-muted); margin-bottom:0.4rem;">
                        <i class="fa-solid fa-at" style="color:var(--color-cyan);"></i> Correos registrados (clic para autocompletar):
                    </div>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap; max-height:74px; overflow-y:auto;">
                        ${users.map(u => `
                            <button type="button" onclick="AuthModule.selectLoginEmail('${u.email}')"
                                    style="display:inline-flex; align-items:center; gap:0.35rem; padding:0.25rem 0.6rem; border-radius:999px; border:1px solid ${u.role === 'admin' ? 'rgba(0,207,255,0.45)' : 'rgba(255,255,255,0.14)'}; background:rgba(6,17,31,0.75); color:var(--text-main); font-size:0.74rem; cursor:pointer;">
                                <img src="${u.avatar}" style="width:18px; height:18px; border-radius:50%;">
                                <span>${u.email}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Correo Electrónico</label>
                    <input type="email" id="login-email" list="registered-emails-list" class="form-control" autocomplete="email" required placeholder="Empieza a escribir para autocompletar...">
                    <datalist id="registered-emails-list">
                        ${users.map(u => `<option value="${u.email}">${u.name} (${u.role.toUpperCase()})</option>`).join('')}
                    </datalist>
                </div>

                <div class="form-group">
                    <label class="form-label">Contraseña Privada</label>
                    <div style="position:relative;">
                        <input type="${this.showPassword ? 'text' : 'password'}" id="login-password" class="form-control" autocomplete="current-password" required placeholder="••••••••••••" style="padding-right:2.6rem;">
                        <button type="button" onclick="AuthModule.togglePasswordVisibility()" style="position:absolute; right:0.75rem; top:50%; transform:translateY(-50%); background:none; border:none; color:var(--text-muted); cursor:pointer;">
                            <i class="fa-solid ${this.showPassword ? 'fa-eye-slash' : 'fa-eye'}"></i>
                        </button>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary" style="width:100%; margin-top:0.5rem; padding:0.85rem;">
                    <i class="fa-solid fa-lock"></i> Verificar e Ingresar
                </button>

                <p style="text-align:center; font-size:0.82rem; color:var(--text-muted); margin-top:1.25rem;">
                    ¿Aún no tienes cuenta? <a href="#" onclick="event.preventDefault(); AuthModule.switchTab('register');" style="color:var(--color-cyan); font-weight:600;">Crea tu cuenta aquí</a>
                </p>
            </form>
        `;
    },

    renderRegisterForm(teams) {
        const currentAnimal = AquaAvatars.animals.find(a => a.id === this.selectedAnimalId) || AquaAvatars.animals[0];
        const groups = ['Todos', 'Andes Cusco', 'Vida Acuática', 'Bosque & Selva', 'Fauna Global'];
        const filteredAnimals = this.animalFilterGroup === 'Todos'
            ? AquaAvatars.animals
            : AquaAvatars.animals.filter(a => a.group === this.animalFilterGroup);

        const randomNum = Math.floor(100 + Math.random() * 900);
        const defaultName = `EcoLíder Cusco ${randomNum}`;
        const defaultEmail = `ecolider.cusco.${randomNum}@aqualife.eco`;
        const defaultPass = `CuscoAgua${randomNum}!`;

        return `
            <form onsubmit="AuthModule.handleRegister(event)">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.25rem; flex-wrap:wrap;">
                    <h3 style="margin:0;">Crear Cuenta Protegida</h3>
                    <button type="button" class="btn btn-neon-outline btn-sm" style="font-size:0.72rem; padding:0.25rem 0.6rem;" onclick="AuthModule.fillSampleRegistration()">
                        <i class="fa-solid fa-wand-magic-sparkles"></i> Regenerar Datos
                    </button>
                </div>
                <p style="color:var(--text-muted); font-size:0.82rem; margin-bottom:0.85rem;">
                    Al escribir tu nombre, el correo se autocompleta automáticamente.
                </p>

                <!-- Selector de Animalitos -->
                <div style="background:rgba(6,17,31,0.78); border:var(--border-glass); border-radius:var(--radius-md); padding:0.7rem; margin-bottom:0.8rem;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:0.65rem; margin-bottom:0.5rem;">
                        <div style="display:flex; align-items:center; gap:0.65rem; min-width:0;">
                            <img src="${AquaAvatars.getSvgUrl(currentAnimal)}" alt="${currentAnimal.name}" style="width:44px; height:44px; min-width:44px; border-radius:50%;">
                            <div style="min-width:0;">
                                <div style="font-size:0.65rem; color:var(--color-turquoise); font-weight:700;">AVATAR ELEGIDO</div>
                                <div style="font-weight:700; font-size:0.86rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${currentAnimal.name}</div>
                            </div>
                        </div>
                        <button type="button" class="btn btn-eco btn-sm" style="flex-shrink:0;" onclick="AuthModule.pickRandomAnimal()">
                            <i class="fa-solid fa-shuffle"></i> Aleatorio
                        </button>
                    </div>

                    <div style="display:flex; gap:0.3rem; flex-wrap:wrap; margin-bottom:0.45rem;">
                        ${groups.map(g => `
                            <button type="button" onclick="AuthModule.setAnimalGroup('${g}')"
                                    style="font-size:0.65rem; padding:0.16rem 0.45rem; border-radius:999px; border:1px solid ${this.animalFilterGroup === g ? 'var(--color-cyan)' : 'rgba(255,255,255,0.14)'}; background:${this.animalFilterGroup === g ? 'rgba(0,207,255,0.22)' : 'transparent'}; color:var(--text-main); cursor:pointer;">
                                ${g}
                            </button>
                        `).join('')}
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(38px, 1fr)); gap:0.3rem; max-height:86px; overflow-y:auto; padding:0.15rem;">
                        ${filteredAnimals.map(a => {
                            const active = a.id === this.selectedAnimalId;
                            return `
                                <button type="button" title="${a.name}" onclick="AuthModule.selectAnimal('${a.id}')"
                                        style="width:36px; height:36px; border-radius:50%; border:2px solid ${active ? '#FFD166' : 'rgba(255,255,255,0.08)'}; background:${a.bg2}; font-size:1.2rem; display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0;">
                                    ${a.emoji}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="form-group" style="margin-bottom:0.65rem;">
                    <label class="form-label">Nombre Completo (autocompleta el correo)</label>
                    <input type="text" id="reg-name" class="form-control" required value="${defaultName}" oninput="AuthModule.autoSuggestEmailFromName(this.value)">
                </div>

                <div class="form-group" style="margin-bottom:0.65rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.3rem; margin-bottom:0.25rem;">
                        <label class="form-label" style="margin:0;">Correo Electrónico</label>
                        <div style="display:flex; gap:0.25rem;">
                            <button type="button" onclick="AuthModule.applyEmailDomain('aqualife.eco')" style="font-size:0.66rem; padding:0.12rem 0.42rem; border-radius:4px; border:1px solid rgba(0,207,255,0.4); background:rgba(0,207,255,0.12); color:var(--color-cyan); cursor:pointer;">@aqualife.eco</button>
                            <button type="button" onclick="AuthModule.applyEmailDomain('unsaac.edu.pe')" style="font-size:0.66rem; padding:0.12rem 0.42rem; border-radius:4px; border:1px solid rgba(57,229,140,0.4); background:rgba(57,229,140,0.12); color:var(--color-eco-green); cursor:pointer;">@unsaac.edu.pe</button>
                            <button type="button" onclick="AuthModule.applyEmailDomain('gmail.com')" style="font-size:0.66rem; padding:0.12rem 0.42rem; border-radius:4px; border:1px solid rgba(255,255,255,0.2); background:rgba(255,255,255,0.06); color:var(--text-muted); cursor:pointer;">@gmail.com</button>
                        </div>
                    </div>
                    <input type="email" id="reg-email" class="form-control" required value="${defaultEmail}">
                </div>

                <div class="form-group" style="margin-bottom:0.7rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
                        <label class="form-label" style="margin:0;">Contraseña Segura</label>
                        <span id="pwd-strength-label" style="font-size:0.72rem; font-weight:700; color:#00E5C0;">Seguridad: Blindada</span>
                    </div>
                    <input type="text" id="reg-password" class="form-control" required value="${defaultPass}" oninput="AuthModule.updateStrengthUI(this.value)">
                    <div style="height:5px; width:100%; background:rgba(255,255,255,0.08); border-radius:999px; overflow:hidden; margin-top:0.35rem;">
                        <div id="pwd-strength-bar" style="height:100%; width:100%; background:#00E5C0; transition:0.25s;"></div>
                    </div>
                    <div id="pwd-strength-tips" style="font-size:0.69rem; color:var(--text-muted); margin-top:0.25rem;">
                        <i class="fa-solid fa-circle-check"></i> Contraseña lista para cifrado SHA-256.
                    </div>
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.7rem;">
                    <div class="form-group" style="margin-bottom:0.65rem;">
                        <label class="form-label">Rol de Acceso</label>
                        <select id="reg-role" class="form-control" onchange="AuthModule.toggleAdminCodeField(this.value)">
                            <option value="user">Usuario Eco-Líder</option>
                            <option value="admin">Administrador (Requiere Llave)</option>
                        </select>
                    </div>
                    <div class="form-group" style="margin-bottom:0.65rem;">
                        <label class="form-label">Equipo Aqua League</label>
                        <select id="reg-team" class="form-control">
                            ${teams.map(t => `<option value="${t.id}">${t.badge} ${t.name}</option>`).join('')}
                        </select>
                    </div>
                </div>

                <div class="form-group hidden" id="admin-code-group" style="margin-bottom:0.65rem;">
                    <label class="form-label" style="color:#FFD166;"><i class="fa-solid fa-key"></i> Llave Maestra de Administrador</label>
                    <input type="text" id="reg-admin-code" class="form-control" value="CUSCO-ADMIN-2026">
                </div>

                <div class="form-group" style="margin-bottom:0.8rem;">
                    <label class="form-label">Distrito / Universidad</label>
                    <input type="text" id="reg-uni" class="form-control" required value="Cusco Centro / UNSAAC">
                </div>

                <button type="submit" class="btn btn-primary" style="width:100%; padding:0.82rem;">
                    <i class="fa-solid fa-shield-check"></i> Cifrar Contraseña y Crear Cuenta
                </button>
            </form>
        `;
    },

    fillSampleRegistration() {
        const rnd = AquaAvatars.getRandom();
        this.selectedAnimalId = rnd.item.id;
        App.render();
        UI.toast('Nuevos datos predeterminados generados.', 'info');
    },

    selectAnimal(animalId) {
        this.selectedAnimalId = animalId;
        this.preserveFormAndRender();
    },

    setAnimalGroup(group) {
        this.animalFilterGroup = group;
        this.preserveFormAndRender();
    },

    pickRandomAnimal() {
        const rnd = AquaAvatars.getRandom();
        this.selectedAnimalId = rnd.item.id;
        this.preserveFormAndRender();
        UI.toast(`Avatar seleccionado: ${rnd.item.emoji} ${rnd.item.name}`, 'info');
    },

    preserveFormAndRender() {
        const nameVal = document.getElementById('reg-name')?.value || '';
        const emailVal = document.getElementById('reg-email')?.value || '';
        const passVal = document.getElementById('reg-password')?.value || '';
        const uniVal = document.getElementById('reg-uni')?.value || '';

        App.render();

        if (document.getElementById('reg-name')) document.getElementById('reg-name').value = nameVal;
        if (document.getElementById('reg-email')) document.getElementById('reg-email').value = emailVal;
        if (document.getElementById('reg-password')) {
            document.getElementById('reg-password').value = passVal;
            this.updateStrengthUI(passVal);
        }
        if (document.getElementById('reg-uni')) document.getElementById('reg-uni').value = uniVal;
    },

    switchTab(tab) {
        this.activeTab = tab;
        App.render();
    },

    togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
        const input = document.getElementById('login-password');
        const emailInput = document.getElementById('login-email');
        const currentVal = input ? input.value : '';
        const currentEmail = emailInput ? emailInput.value : '';
        App.render();
        const updatedInput = document.getElementById('login-password');
        const updatedEmail = document.getElementById('login-email');
        if (updatedInput) updatedInput.value = currentVal;
        if (updatedEmail) updatedEmail.value = currentEmail;
    },

    toggleAdminCodeField(role) {
        const group = document.getElementById('admin-code-group');
        if (!group) return;
        if (role === 'admin') group.classList.remove('hidden');
        else group.classList.add('hidden');
    },

    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;

        const db = Store.getData();
        const user = db.users.find(u => u.email.toLowerCase() === email);

        if (!user) {
            Store.logSecurityEvent(email, 'desconocido', 'Intento de acceso a correo inexistente');
            UI.toast('Credenciales inválidas.', 'error');
            return;
        }

        const now = Date.now();
        if (user.lockedUntil && user.lockedUntil > now) {
            const secsLeft = Math.ceil((user.lockedUntil - now) / 1000);
            UI.toast(`Cuenta bloqueada por seguridad. Intenta en ${secsLeft}s.`, 'error');
            return;
        }

        const inputHash = await Store.hashPassword(password);
        const isDefaultAdmin = user.passwordHash === 'ADMIN_DEFAULT_HASH' && password === 'AdminCusco2026!';
        const isDefaultUser = user.passwordHash === 'USER_DEFAULT_HASH' && password === 'Valeria2026!';

        if (user.passwordHash !== inputHash && !isDefaultAdmin && !isDefaultUser) {
            user.failedAttempts = (user.failedAttempts || 0) + 1;

            if (user.failedAttempts >= AQUA_CONFIG.MAX_LOGIN_ATTEMPTS) {
                user.lockedUntil = Date.now() + (AQUA_CONFIG.LOCKOUT_SECONDS * 1000);
                user.failedAttempts = 0;
                Store.saveData(db);
                Store.logSecurityEvent(user.name, user.role, `Cuenta bloqueada ${AQUA_CONFIG.LOCKOUT_SECONDS}s por ${AQUA_CONFIG.MAX_LOGIN_ATTEMPTS} fallos`);
                UI.toast(`Demasiados intentos fallidos. Cuenta bloqueada por ${AQUA_CONFIG.LOCKOUT_SECONDS} segundos.`, 'error');
            } else {
                const remaining = AQUA_CONFIG.MAX_LOGIN_ATTEMPTS - user.failedAttempts;
                Store.saveData(db);
                Store.logSecurityEvent(user.name, user.role, `Contraseña incorrecta (${remaining} intentos restantes)`);
                UI.toast(`Contraseña incorrecta. Te quedan ${remaining} intento(s) antes del bloqueo.`, 'warning');
            }
            return;
        }

        if (user.status === 'pending') {
            UI.toast('Tu cuenta está pendiente de verificación.', 'warning');
            return;
        }

        user.failedAttempts = 0;
        user.lockedUntil = 0;
        Store.saveData(db);
        Store.setSession(user.id);
        Store.logSecurityEvent(user.name, user.role, 'Inicio de sesión verificado correctamente');

        UI.toast(`Acceso concedido. Bienvenido/a, ${user.name}.`, 'success');
        Router.navigate(user.role === 'admin' ? 'admin' : 'dashboard');
    },

    async handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim().toLowerCase();
        const password = document.getElementById('reg-password').value;
        const role = document.getElementById('reg-role').value;
        const adminCode = document.getElementById('reg-admin-code') ? document.getElementById('reg-admin-code').value.trim() : '';
        const teamId = document.getElementById('reg-team').value;
        const university = document.getElementById('reg-uni').value.trim();

        this.evaluatePassword(password);
        if (this.passwordStrength.score < 4) {
            UI.toast('Tu contraseña aún es vulnerable: ' + this.passwordStrength.tips.join(', '), 'warning');
            return;
        }

        if (role === 'admin' && adminCode !== AQUA_CONFIG.ADMIN_INVITE_CODE) {
            Store.logSecurityEvent(email, 'intruso', 'Intento fallido de crear cuenta Administrador sin llave válida');
            UI.toast('Llave Maestra de Administrador inválida. Incidente registrado.', 'error');
            return;
        }

        const db = Store.getData();
        if (db.users.some(u => u.email.toLowerCase() === email)) {
            UI.toast('Este correo ya está registrado.', 'warning');
            return;
        }

        const chosenAnimal = AquaAvatars.animals.find(a => a.id === this.selectedAnimalId) || AquaAvatars.animals[0];
        const hashedPassword = await Store.hashPassword(password);

        const newUser = {
            id: 'u' + Date.now(),
            name,
            email,
            passwordHash: hashedPassword,
            role,
            status: 'active',
            xp: role === 'admin' ? 5000 : 150,
            streak: 1,
            teamId,
            avatar: AquaAvatars.getSvgUrl(chosenAnimal),
            university,
            joined: new Date().toISOString().split('T')[0],
            badges: ['b1'],
            failedAttempts: 0,
            lockedUntil: 0
        };

        db.users.push(newUser);
        db.notifications.unshift({
            id: 'n' + Date.now(),
            userId: newUser.id,
            text: `Cuenta protegida con SHA-256 creada. Tu avatar ${chosenAnimal.emoji} ${chosenAnimal.name} está activo.`,
            read: false,
            date: 'Ahora'
        });

        Store.saveData(db);
        Store.setSession(newUser.id);
        Store.logSecurityEvent(name, role, `Nueva cuenta ${role.toUpperCase()} creada con cifrado SHA-256`);

        UI.toast(`¡Cuenta protegida creada con ${chosenAnimal.emoji} ${chosenAnimal.name}!`, 'success');
        Router.navigate(role === 'admin' ? 'admin' : 'dashboard');
    },

    logout() {
        Store.logout();
        UI.toast('Sesión cerrada y auditada.', 'info');
        Router.navigate('landing');
    }
};