const AdminModule = {
    activeTab: 'overview', // 'overview' | 'evidences' | 'users' | 'challenges' | 'rewards' | 'community'

    render() {
        const user = Store.getCurrentUser();
        if (!user || user.role !== 'admin') {
            return UI.emptyState(
                'fa-lock',
                'Acceso Restringido a Administradores',
                'Inicia sesión con el perfil Administrador (admin@aqualife.eco) para gestionar la plataforma.'
            );
        }

        const db = Store.getData();
        const pendingEvidences = db.activities.filter(a => a.status === 'pending');
        const pendingUsers = db.users.filter(u => u.status === 'pending');

        const tabs = [
            { id: 'overview', label: 'Resumen & Reportes', icon: 'fa-chart-pie' },
            { id: 'evidences', label: `Evidencias (${pendingEvidences.length})`, icon: 'fa-clipboard-check' },
            { id: 'users', label: `Usuarios (${db.users.length})`, icon: 'fa-users-gear' },
            { id: 'challenges', label: `Desafíos (${db.challenges.length})`, icon: 'fa-bullseye' },
            { id: 'rewards', label: `Recompensas (${db.rewards.length})`, icon: 'fa-gift' },
            { id: 'community', label: `Comunidad (${db.posts.length})`, icon: 'fa-comments' }
        ];

        return `
            <!-- Cabecera Panel Admin -->
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1.5rem;">
                <div>
                    <span class="badge badge-cyan"><i class="fa-solid fa-user-shield"></i> CENTRO DE CONTROL ADMINISTRATIVO</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">Panel de Administración AQUA LIFE</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Gestiona usuarios, aprueba evidencias de retos, publica desafíos y supervisa el ecosistema en tiempo real.
                    </p>
                </div>

                <button class="btn btn-eco btn-sm" onclick="AdminModule.exportReport()">
                    <i class="fa-solid fa-file-arrow-down"></i> Descargar Reporte Demo
                </button>
            </div>

            <!-- Navegación por Pestañas del Administrador -->
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.5rem; background:rgba(6,17,31,0.75); padding:0.45rem; border-radius:var(--radius-sm); border:var(--border-glass);">
                ${tabs.map(t => `
                    <button class="btn btn-sm ${this.activeTab === t.id ? 'btn-primary' : ''}"
                            style="${this.activeTab !== t.id ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="AdminModule.setTab('${t.id}')">
                        <i class="fa-solid ${t.icon}"></i> ${t.label}
                    </button>
                `).join('')}
            </div>

            ${this.renderTabContent(db, pendingEvidences, pendingUsers)}
        `;
    },

    renderTabContent(db, pendingEvidences, pendingUsers) {
        switch (this.activeTab) {
            case 'overview':
                return this.renderOverview(db, pendingEvidences, pendingUsers);
            case 'evidences':
                return this.renderEvidences(db);
            case 'users':
                return this.renderUsers(db);
            case 'challenges':
                return this.renderChallenges(db);
            case 'rewards':
                return this.renderRewards(db);
            case 'community':
                return this.renderCommunity(db);
            default:
                return '';
        }
    },

    // 1. RESUMEN GENERAL Y ACTIVIDAD RECIENTE
    renderOverview(db, pendingEvidences, pendingUsers) {
        return `
            <div class="grid-4" style="margin-bottom:1.5rem;">
                <div class="glass-card card-padding">
                    <div style="font-size:0.82rem; color:var(--text-muted);">Evidencias por Validar</div>
                    <div style="font-size:1.85rem; font-weight:700; color:var(--color-warning); margin:0.25rem 0;">${pendingEvidences.length}</div>
                    <button class="btn btn-neon-outline btn-sm" onclick="AdminModule.setTab('evidences')">Revisar ahora</button>
                </div>

                <div class="glass-card card-padding">
                    <div style="font-size:0.82rem; color:var(--text-muted);">Solicitudes de Usuarios</div>
                    <div style="font-size:1.85rem; font-weight:700; color:var(--color-cyan); margin:0.25rem 0;">${pendingUsers.length}</div>
                    <button class="btn btn-neon-outline btn-sm" onclick="AdminModule.setTab('users')">Gestionar usuarios</button>
                </div>

                <div class="glass-card card-padding">
                    <div style="font-size:0.82rem; color:var(--text-muted);">Desafíos Publicados</div>
                    <div style="font-size:1.85rem; font-weight:700; color:var(--color-eco-green); margin:0.25rem 0;">${db.challenges.length}</div>
                    <button class="btn btn-neon-outline btn-sm" onclick="AdminModule.openNewChallengeModal()">+ Crear Desafío</button>
                </div>

                <div class="glass-card card-padding">
                    <div style="font-size:0.82rem; color:var(--text-muted);">Canjes Realizados</div>
                    <div style="font-size:1.85rem; font-weight:700; color:var(--color-turquoise); margin:0.25rem 0;">${db.redemptions.length}</div>
                    <button class="btn btn-neon-outline btn-sm" onclick="AdminModule.setTab('rewards')">Ver premios</button>
                </div>
            </div>

            <div class="grid-2">
                <!-- Actividad Reciente del Sistema -->
                <div class="glass-card card-padding">
                    <h3 style="font-size:1.05rem; margin-bottom:1rem;"><i class="fa-solid fa-clock-rotate-left" style="color:var(--color-cyan);"></i> Últimas Actividades Registradas</h3>
                    <div style="display:flex; flex-direction:column; gap:0.65rem;">
                        ${db.activities.slice(0, 6).map(a => `
                            <div style="display:flex; justify-content:space-between; align-items:center; padding:0.65rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm); font-size:0.84rem;">
                                <div>
                                    <strong>${a.userName}</strong> • <span style="color:var(--text-muted);">${a.challengeTitle}</span>
                                </div>
                                <span class="badge ${a.status === 'approved' ? 'badge-green' : a.status === 'pending' ? 'badge-warning' : 'badge-cyan'}">${a.status.toUpperCase()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Estadísticas Consolidadas -->
                <div class="glass-card card-padding">
                    <h3 style="font-size:1.05rem; margin-bottom:1rem;"><i class="fa-solid fa-chart-simple" style="color:var(--color-eco-green);"></i> Indicadores Ambientales (Demo)</h3>
                    <div style="display:flex; flex-direction:column; gap:0.75rem; font-size:0.9rem;">
                        <div style="display:flex; justify-content:space-between; padding:0.65rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm);">
                            <span>Agua Conservada Total:</span>
                            <strong style="color:var(--color-cyan);">${db.stats.waterSavedLiters.toLocaleString()} L</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.65rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm);">
                            <span>Residuos Reciclados:</span>
                            <strong style="color:var(--color-turquoise);">${db.stats.wasteRecycledKg.toLocaleString()} kg</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.65rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm);">
                            <span>Árboles Plantados:</span>
                            <strong style="color:var(--color-eco-green);">${db.stats.treesPlanted.toLocaleString()}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.65rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm);">
                            <span>Retos Completados:</span>
                            <strong style="color:#FFD166;">${db.stats.challengesCompleted.toLocaleString()}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // 2. VALIDACIÓN DE EVIDENCIAS
    renderEvidences(db) {
        return `
            <div class="glass-card card-padding">
                <h3 style="margin-bottom:0.35rem;">Validación de Evidencias de AQUA CHALLENGE</h3>
                <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1.25rem;">
                    Al aprobar una evidencia, los puntos XP se acreditan inmediatamente al usuario y a su equipo en Aqua League.
                </p>

                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Participante</th>
                                <th>Desafío</th>
                                <th>Evidencia Enviada</th>
                                <th>Puntos</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${db.activities.map(act => `
                                <tr>
                                    <td><strong>${act.userName}</strong><br><small style="color:var(--text-muted);">${act.date}</small></td>
                                    <td>${act.challengeTitle}</td>
                                    <td style="max-width:280px; font-size:0.83rem; color:var(--text-muted);">
                                        ${act.evidence || '<em>En progreso (sin envío)</em>'}
                                    </td>
                                    <td style="color:var(--color-eco-green); font-weight:700;">+${act.points} XP</td>
                                    <td>
                                        <span class="badge ${act.status === 'approved' ? 'badge-green' : act.status === 'pending' ? 'badge-warning' : act.status === 'rejected' ? 'badge-danger' : 'badge-cyan'}">
                                            ${act.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td>
                                        ${act.status === 'pending' ? `
                                            <div style="display:flex; gap:0.45rem;">
                                                <button class="btn btn-eco btn-sm" onclick="AdminModule.reviewEvidence('${act.id}', 'approved')">
                                                    <i class="fa-solid fa-check"></i> Aprobar
                                                </button>
                                                <button class="btn btn-danger btn-sm" onclick="AdminModule.reviewEvidence('${act.id}', 'rejected')">
                                                    <i class="fa-solid fa-xmark"></i>
                                                </button>
                                            </div>
                                        ` : `<span style="font-size:0.8rem; color:var(--text-muted);">Procesado</span>`}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // 3. GESTIÓN DE USUARIOS
    renderUsers(db) {
        return `
            <div class="glass-card card-padding">
                <h3 style="margin-bottom:1rem;">Gestión de Usuarios y Solicitudes (${db.users.length})</h3>
                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Institución</th>
                                <th>Rol</th>
                                <th>XP</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${db.users.map(u => `
                                <tr>
                                    <td>
                                        <div style="display:flex; align-items:center; gap:0.65rem;">
                                            <img src="${u.avatar}" style="width:32px; height:32px; border-radius:50%; object-fit:cover;">
                                            <div>
                                                <strong>${u.name}</strong>
                                                <div style="font-size:0.75rem; color:var(--text-muted);">${u.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style="font-size:0.84rem; color:var(--text-muted);">${u.university}</td>
                                    <td><span class="badge ${u.role === 'admin' ? 'badge-cyan' : 'badge-green'}">${u.role.toUpperCase()}</span></td>
                                    <td style="font-weight:700;">${u.xp.toLocaleString()} XP</td>
                                    <td>
                                        <span class="badge ${u.status === 'active' ? 'badge-green' : 'badge-warning'}">
                                            ${u.status === 'active' ? 'ACTIVO' : 'PENDIENTE'}
                                        </span>
                                    </td>
                                    <td>
                                        ${u.status === 'pending'
                                            ? `<button class="btn btn-primary btn-sm" onclick="AdminModule.approveUser('${u.id}')"><i class="fa-solid fa-user-check"></i> Aprobar</button>`
                                            : `<span style="font-size:0.8rem; color:var(--color-eco-green);">Verificado</span>`
                                        }
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // 4. GESTIÓN DE DESAFÍOS
    renderChallenges(db) {
        return `
            <div class="glass-card card-padding">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.75rem;">
                    <h3>Catálogo de Desafíos (${db.challenges.length})</h3>
                    <button class="btn btn-primary btn-sm" onclick="AdminModule.openNewChallengeModal()">
                        <i class="fa-solid fa-plus"></i> Nuevo Desafío
                    </button>
                </div>

                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Título</th>
                                <th>Categoría</th>
                                <th>Dificultad</th>
                                <th>Puntos XP</th>
                                <th>Participantes</th>
                                <th>Eliminar</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${db.challenges.map(c => `
                                <tr>
                                    <td><strong>${c.title}</strong></td>
                                    <td><span class="badge badge-cyan">${c.category}</span></td>
                                    <td>${c.difficulty}</td>
                                    <td style="color:var(--color-eco-green); font-weight:700;">+${c.points} XP</td>
                                    <td>${c.participants}</td>
                                    <td>
                                        <button class="btn btn-danger btn-sm" onclick="AdminModule.deleteChallenge('${c.id}')">
                                            <i class="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // 5. GESTIÓN DE RECOMPENSAS
    renderRewards(db) {
        return `
            <div class="glass-card card-padding">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.75rem;">
                    <h3>Inventario de Recompensas (${db.rewards.length})</h3>
                    <button class="btn btn-primary btn-sm" onclick="AdminModule.openNewRewardModal()">
                        <i class="fa-solid fa-plus"></i> Nueva Recompensa
                    </button>
                </div>

                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Premio</th>
                                <th>Categoría</th>
                                <th>Costo XP</th>
                                <th>Stock Actual</th>
                                <th>Reabastecer</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${db.rewards.map(r => `
                                <tr>
                                    <td><strong>${r.title}</strong></td>
                                    <td><span class="badge badge-cyan">${r.category}</span></td>
                                    <td style="color:var(--color-turquoise); font-weight:700;">${r.cost.toLocaleString()} XP</td>
                                    <td><strong>${r.stock}</strong> unidades</td>
                                    <td>
                                        <button class="btn btn-eco btn-sm" onclick="AdminModule.restockReward('${r.id}')">
                                            +5 Stock
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // 6. MODERACIÓN DE COMUNIDAD
    renderCommunity(db) {
        return `
            <div class="glass-card card-padding">
                <h3 style="margin-bottom:1rem;">Publicaciones de Aqua Community (${db.posts.length})</h3>
                <div style="display:flex; flex-direction:column; gap:0.85rem;">
                    ${db.posts.map(p => `
                        <div style="padding:0.95rem; border-radius:var(--radius-sm); background:rgba(6,17,31,0.65); border:var(--border-glass); display:flex; justify-content:space-between; align-items:flex-start; gap:1rem;">
                            <div>
                                <div style="font-size:0.85rem; margin-bottom:0.3rem;">
                                    <strong style="color:var(--color-cyan);">${p.userName}</strong> • <span style="color:var(--text-muted);">${p.date}</span> • ❤️ ${p.likes}
                                </div>
                                <p style="font-size:0.9rem;">${p.content}</p>
                            </div>
                            <button class="btn btn-danger btn-sm" onclick="AdminModule.deletePost('${p.id}')">
                                <i class="fa-solid fa-trash"></i> Eliminar
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    setTab(tab) {
        this.activeTab = tab;
        App.render();
    },

    // ACCIONES ADMINISTRATIVAS REALES
    reviewEvidence(activityId, decision) {
        const db = Store.getData();
        const act = db.activities.find(a => a.id === activityId);
        if (!act) return;

        act.status = decision;

        if (decision === 'approved') {
            const targetUser = db.users.find(u => u.id === act.userId);
            if (targetUser) {
                targetUser.xp += act.points;
                const team = db.teams.find(t => t.id === targetUser.teamId);
                if (team) team.points += act.points;
            }
            db.stats.challengesCompleted += 1;
            db.stats.waterSavedLiters += 120;

            db.notifications.unshift({
                id: 'n' + Date.now(),
                userId: act.userId,
                text: `¡Evidencia aprobada en "${act.challengeTitle}"! Ganaste +${act.points} XP.`,
                read: false,
                date: 'Ahora'
            });
            UI.toast(`Evidencia aprobada (+${act.points} XP acreditados a ${act.userName}).`, 'success');
        } else {
            db.notifications.unshift({
                id: 'n' + Date.now(),
                userId: act.userId,
                text: `Tu evidencia en "${act.challengeTitle}" requiere corrección. Vuelve a enviarla.`,
                read: false,
                date: 'Ahora'
            });
            UI.toast('Evidencia marcada como rechazada.', 'warning');
        }

        Store.saveData(db);
        App.render();
    },

    approveUser(userId) {
        const db = Store.getData();
        const u = db.users.find(item => item.id === userId);
        if (!u) return;

        u.status = 'active';
        Store.saveData(db);
        UI.toast(`Usuario ${u.name} aprobado y activado.`, 'success');
        App.render();
    },

    openNewChallengeModal() {
        UI.openModal(
            '<i class="fa-solid fa-plus-circle" style="color:var(--color-cyan);"></i> Crear Nuevo Desafío',
            `
                <form onsubmit="AdminModule.createChallenge(event)">
                    <div class="form-group">
                        <label class="form-label">Nombre del Desafío</label>
                        <input type="text" id="new-ch-title" class="form-control" required placeholder="Ej. Limpieza Río Huatanay Sector Wanchaq">
                    </div>
                    <div class="grid-2" style="gap:0.75rem;">
                        <div class="form-group">
                            <label class="form-label">Categoría</label>
                            <select id="new-ch-cat" class="form-control">
                                ${AQUA_CONFIG.CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Dificultad</label>
                            <select id="new-ch-diff" class="form-control">
                                <option value="Fácil">Fácil</option>
                                <option value="Media">Media</option>
                                <option value="Difícil">Difícil</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid-2" style="gap:0.75rem;">
                        <div class="form-group">
                            <label class="form-label">Duración</label>
                            <input type="text" id="new-ch-dur" class="form-control" value="7 días" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Puntos XP</label>
                            <input type="number" id="new-ch-pts" class="form-control" value="400" min="50" max="2000" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Descripción</label>
                        <textarea id="new-ch-desc" class="form-control" rows="2" required placeholder="Describe las instrucciones del reto..."></textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
                        <button type="button" class="btn btn-neon-outline" onclick="UI.closeModal()">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Publicar Desafío</button>
                    </div>
                </form>
            `
        );
    },

    createChallenge(e) {
        e.preventDefault();
        const db = Store.getData();
        db.challenges.unshift({
            id: 'c' + Date.now(),
            title: document.getElementById('new-ch-title').value.trim(),
            category: document.getElementById('new-ch-cat').value,
            difficulty: document.getElementById('new-ch-diff').value,
            duration: document.getElementById('new-ch-dur').value.trim(),
            points: parseInt(document.getElementById('new-ch-pts').value, 10) || 300,
            participants: 1,
            image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500',
            desc: document.getElementById('new-ch-desc').value.trim()
        });

        Store.saveData(db);
        UI.closeModal();
        UI.toast('¡Nuevo desafío publicado en AQUA CHALLENGE!', 'success');
        App.render();
    },

    deleteChallenge(id) {
        const db = Store.getData();
        db.challenges = db.challenges.filter(c => c.id !== id);
        Store.saveData(db);
        UI.toast('Desafío eliminado del catálogo.', 'info');
        App.render();
    },

    openNewRewardModal() {
        UI.openModal(
            '<i class="fa-solid fa-gift" style="color:var(--color-turquoise);"></i> Añadir Recompensa',
            `
                <form onsubmit="AdminModule.createReward(event)">
                    <div class="form-group">
                        <label class="form-label">Nombre del Premio</label>
                        <input type="text" id="new-rw-title" class="form-control" required placeholder="Ej. Cantimplora Andina Eco-Acero">
                    </div>
                    <div class="grid-2" style="gap:0.75rem;">
                        <div class="form-group">
                            <label class="form-label">Categoría</label>
                            <input type="text" id="new-rw-cat" class="form-control" value="Productos sostenibles" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Costo (XP)</label>
                            <input type="number" id="new-rw-cost" class="form-control" value="750" min="100" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Stock Inicial</label>
                        <input type="number" id="new-rw-stock" class="form-control" value="15" min="1" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Descripción</label>
                        <textarea id="new-rw-desc" class="form-control" rows="2" required placeholder="Detalles del beneficio sostenible..."></textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
                        <button type="button" class="btn btn-neon-outline" onclick="UI.closeModal()">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Guardar Recompensa</button>
                    </div>
                </form>
            `
        );
    },

    createReward(e) {
        e.preventDefault();
        const db = Store.getData();
        db.rewards.unshift({
            id: 'r' + Date.now(),
            title: document.getElementById('new-rw-title').value.trim(),
            category: document.getElementById('new-rw-cat').value.trim(),
            cost: parseInt(document.getElementById('new-rw-cost').value, 10) || 500,
            stock: parseInt(document.getElementById('new-rw-stock').value, 10) || 10,
            image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
            desc: document.getElementById('new-rw-desc').value.trim()
        });

        Store.saveData(db);
        UI.closeModal();
        UI.toast('Nueva recompensa agregada a Aqua Rewards.', 'success');
        App.render();
    },

    restockReward(id) {
        const db = Store.getData();
        const r = db.rewards.find(item => item.id === id);
        if (r) r.stock += 5;
        Store.saveData(db);
        UI.toast(`Stock actualizado (+5 unidades para "${r.title}").`, 'success');
        App.render();
    },

    deletePost(postId) {
        const db = Store.getData();
        db.posts = db.posts.filter(p => p.id !== postId);
        Store.saveData(db);
        UI.toast('Publicación eliminada por moderación.', 'info');
        App.render();
    },

    exportReport() {
        const db = Store.getData();
        const content = [
            'REPORTE EJECUTIVO DE IMPACTO - AQUA LIFE (DATOS DEMO)',
            `Fecha de emisión: ${new Date().toLocaleDateString()}`,
            '--------------------------------------------------',
            `Usuarios registrados: ${db.users.length}`,
            `Equipos en Aqua League: ${db.teams.length}`,
            `Desafíos disponibles: ${db.challenges.length}`,
            `Agua conservada: ${db.stats.waterSavedLiters.toLocaleString()} Litros`,
            `Residuos reciclados: ${db.stats.wasteRecycledKg.toLocaleString()} kg`,
            `Árboles plantados: ${db.stats.treesPlanted.toLocaleString()}`,
            `Retos completados: ${db.stats.challengesCompleted.toLocaleString()}`
        ].join('\n');

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'Reporte_Impacto_AquaLife_Demo.txt';
        link.click();
        UI.toast('Reporte ejecutivo descargado.', 'success');
    }
};