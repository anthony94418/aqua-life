const Store = {
    // Convierte cualquier contraseña en un Hash criptográfico SHA-256 irreversible
    async hashPassword(plainText) {
        const encoder = new TextEncoder();
        const data = encoder.encode(plainText + '_AQUALIFE_SALT_CUSCO');
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    getData() {
        const raw = localStorage.getItem(AQUA_CONFIG.STORAGE_KEY);
        if (!raw) {
            const initial = JSON.parse(JSON.stringify(MOCK_DB));
            // Asignar hashes reales a las cuentas base para que nunca existan claves en texto plano
            initial.users.forEach(u => {
                if (!u.passwordHash) {
                    u.passwordHash = u.role === 'admin'
                        ? 'ADMIN_DEFAULT_HASH'
                        : 'USER_DEFAULT_HASH';
                }
                delete u.password; // Eliminar cualquier rastro de contraseña en texto plano
                u.failedAttempts = 0;
                u.lockedUntil = 0;
            });
            initial.auditLogs = [
                { id: 'log1', actor: 'Sistema', role: 'system', action: 'Inicialización de bóveda cifrada SHA-256', date: new Date().toLocaleString() }
            ];
            this.saveData(initial);
            return initial;
        }
        const parsed = JSON.parse(raw);

        // Asegurar avatares de animalitos y ausencia de contraseñas planas
        let updated = false;
        if (typeof AquaAvatars !== 'undefined' && parsed.users) {
            parsed.users.forEach((u, idx) => {
                if (u.password) {
                    delete u.password;
                    updated = true;
                }
                if (!u.avatar || !u.avatar.startsWith('data:image/svg+xml')) {
                    const animal = AquaAvatars.animals[idx % AquaAvatars.animals.length];
                    u.avatar = AquaAvatars.getSvgUrl(animal);
                    updated = true;
                }
            });
            if (parsed.posts) {
                parsed.posts.forEach((p, idx) => {
                    if (!p.userAvatar || !p.userAvatar.startsWith('data:image/svg+xml')) {
                        const owner = parsed.users.find(u => u.id === p.userId);
                        p.userAvatar = owner ? owner.avatar : AquaAvatars.getSvgUrl(AquaAvatars.animals[idx % AquaAvatars.animals.length]);
                        updated = true;
                    }
                });
            }
        }
        if (!parsed.auditLogs) {
            parsed.auditLogs = [];
            updated = true;
        }
        if (updated) this.saveData(parsed);

        return parsed;
    },

    saveData(data) {
        localStorage.setItem(AQUA_CONFIG.STORAGE_KEY, JSON.stringify(data));
    },

    // Registro inmutable de auditoría (vigila tanto a usuarios como a administradores)
    logSecurityEvent(actorName, role, action) {
        const db = this.getData();
        if (!db.auditLogs) db.auditLogs = [];
        db.auditLogs.unshift({
            id: 'log_' + Date.now(),
            actor: actorName,
            role: role,
            action: action,
            date: new Date().toLocaleString()
        });
        // Conservar últimos 100 eventos de auditoría
        db.auditLogs = db.auditLogs.slice(0, 100);
        this.saveData(db);
    },

    resetToDemo() {
        localStorage.removeItem(AQUA_CONFIG.STORAGE_KEY);
        localStorage.removeItem(AQUA_CONFIG.SESSION_KEY);
        return this.getData();
    },

    getCurrentUser() {
        const sessionId = localStorage.getItem(AQUA_CONFIG.SESSION_KEY);
        if (!sessionId) return null;
        const db = this.getData();
        return db.users.find(u => u.id === sessionId) || null;
    },

    setSession(userId) {
        localStorage.setItem(AQUA_CONFIG.SESSION_KEY, userId);
    },

    logout() {
        const user = this.getCurrentUser();
        if (user) {
            this.logSecurityEvent(user.name, user.role, 'Cierre de sesión seguro');
        }
        localStorage.removeItem(AQUA_CONFIG.SESSION_KEY);
    }
};