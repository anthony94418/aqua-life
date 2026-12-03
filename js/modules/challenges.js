const ChallengesModule = {
    selectedCategory: 'Todas',
    selectedDifficulty: 'Todas',
    searchQuery: '',
    activeTab: 'catalog', // 'catalog' | 'my-challenges'

    render() {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const userActivities = db.activities.filter(a => a.userId === user.id);

        const filtered = db.challenges.filter(ch => {
            const matchCat = this.selectedCategory === 'Todas' || ch.category === this.selectedCategory;
            const matchDiff = this.selectedDifficulty === 'Todas' || ch.difficulty === this.selectedDifficulty;
            const matchSearch = ch.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                                ch.desc.toLowerCase().includes(this.searchQuery.toLowerCase());
            return matchCat && matchDiff && matchSearch;
        });

        return `
            <!-- Encabezado y Pestañas -->
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1.5rem;">
                <div>
                    <span class="badge badge-cyan"><i class="fa-solid fa-droplet"></i> MOTOR DE ACCIÓN AMBIENTAL</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">AQUA CHALLENGE</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">Elige un reto ecológico, cumple la misión y envía tu evidencia para ganar puntos XP y medallas.</p>
                </div>

                <div style="display:flex; gap:0.5rem; background:rgba(6,17,31,0.7); padding:0.35rem; border-radius:var(--radius-sm); border:var(--border-glass);">
                    <button class="btn btn-sm ${this.activeTab === 'catalog' ? 'btn-primary' : ''}" 
                            style="${this.activeTab !== 'catalog' ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="ChallengesModule.setTab('catalog')">
                        Catálogo (${db.challenges.length})
                    </button>
                    <button class="btn btn-sm ${this.activeTab === 'my-challenges' ? 'btn-primary' : ''}" 
                            style="${this.activeTab !== 'my-challenges' ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="ChallengesModule.setTab('my-challenges')">
                        <i class="fa-solid fa-clipboard-check"></i> Mis Retos (${userActivities.length})
                    </button>
                </div>
            </div>

            ${this.activeTab === 'catalog' ? this.renderCatalog(filtered, userActivities) : this.renderMyChallenges(userActivities)}
        `;
    },

    renderCatalog(challenges, userActivities) {
        return `
            <!-- Barra de Filtros -->
            <div class="glass-card" style="padding:1rem; margin-bottom:1.5rem; display:grid; grid-template-columns: 1.5fr 1fr 1fr; gap:0.85rem;">
                <div style="position:relative;">
                    <i class="fa-solid fa-magnifying-glass" style="position:absolute; left:0.9rem; top:50%; transform:translateY(-50%); color:var(--text-muted);"></i>
                    <input type="text" class="form-control" style="padding-left:2.4rem;" 
                           placeholder="Buscar desafío por nombre o palabra clave..." 
                           value="${this.searchQuery}"
                           oninput="ChallengesModule.onSearch(this.value)">
                </div>

                <select class="form-control" onchange="ChallengesModule.onFilterCat(this.value)">
                    <option value="Todas" ${this.selectedCategory === 'Todas' ? 'selected' : ''}>Todas las categorías</option>
                    ${AQUA_CONFIG.CATEGORIES.map(c => `<option value="${c}" ${this.selectedCategory === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>

                <select class="form-control" onchange="ChallengesModule.onFilterDiff(this.value)">
                    <option value="Todas" ${this.selectedDifficulty === 'Todas' ? 'selected' : ''}>Dificultad: Todas</option>
                    <option value="Fácil" ${this.selectedDifficulty === 'Fácil' ? 'selected' : ''}>Fácil</option>
                    <option value="Media" ${this.selectedDifficulty === 'Media' ? 'selected' : ''}>Media</option>
                    <option value="Difícil" ${this.selectedDifficulty === 'Difícil' ? 'selected' : ''}>Difícil</option>
                </select>
            </div>

            <!-- Cuadrícula de 3 Columnas de Desafíos -->
            ${challenges.length === 0 ? UI.emptyState('fa-filter-circle-xmark', 'No se encontraron desafíos', 'Prueba cambiando los filtros de categoría o dificultad.') : `
                <div class="grid-3">
                    ${challenges.map(ch => {
                        const existingAct = userActivities.find(a => a.challengeId === ch.id);
                        return `
                            <div class="glass-card challenge-card-wrapper">
                                <div style="position:relative; height:165px; overflow:hidden;">
                                    <img src="${ch.image}" alt="${ch.title}" class="challenge-card-img">
                                    <span class="badge badge-cyan" style="position:absolute; top:0.75rem; left:0.75rem; background:rgba(6,17,31,0.88);">
                                        ${ch.category}
                                    </span>
                                    <span class="badge ${ch.difficulty === 'Fácil' ? 'badge-green' : ch.difficulty === 'Media' ? 'badge-warning' : 'badge-danger'}" 
                                          style="position:absolute; top:0.75rem; right:0.75rem; background:rgba(6,17,31,0.88);">
                                        ${ch.difficulty}
                                    </span>
                                </div>

                                <div class="card-body">
                                    <div>
                                        <h3 style="font-size:1.08rem; margin-bottom:0.45rem;">${ch.title}</h3>
                                        <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:1rem; line-height:1.45;">${ch.desc}</p>
                                    </div>

                                    <div>
                                        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:var(--text-muted); padding-top:0.75rem; border-top:var(--border-glass); margin-bottom:0.85rem;">
                                            <span><i class="fa-regular fa-clock"></i> ${ch.duration}</span>
                                            <span><i class="fa-solid fa-users"></i> ${ch.participants}</span>
                                            <span style="color:var(--color-eco-green); font-weight:700;"><i class="fa-solid fa-bolt"></i> +${ch.points} XP</span>
                                        </div>

                                        ${this.renderCardAction(ch, existingAct)}
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `}
        `;
    },

    renderCardAction(ch, act) {
        if (!act) {
            return `
                <button class="btn btn-primary" style="width:100%;" onclick="ChallengesModule.joinChallenge('${ch.id}')">
                    <i class="fa-solid fa-plus"></i> Participar en Reto
                </button>
            `;
        }
        if (act.status === 'in_progress') {
            return `
                <button class="btn btn-eco" style="width:100%;" onclick="ChallengesModule.openEvidenceModal('${act.id}')">
                    <i class="fa-solid fa-camera"></i> Enviar Evidencia
                </button>
            `;
        }
        if (act.status === 'pending') {
            return `
                <button class="btn btn-neon-outline" style="width:100%; border-color:var(--color-warning); color:var(--color-warning);" disabled>
                    <i class="fa-solid fa-hourglass-half"></i> Evidencia en Revisión
                </button>
            `;
        }
        return `
            <button class="btn btn-neon-outline" style="width:100%; border-color:var(--color-eco-green); color:var(--color-eco-green);" disabled>
                <i class="fa-solid fa-circle-check"></i> Completado (+${ch.points} XP)
            </button>
        `;
    },

    renderMyChallenges(activities) {
        if (activities.length === 0) {
            return UI.emptyState(
                'fa-seedling',
                'Aún no te has inscrito en ningún desafío',
                'Explora el catálogo de AQUA CHALLENGE, únete a tu primer reto y empieza a sumar puntos XP.',
                `<button class="btn btn-primary" onclick="ChallengesModule.setTab('catalog')">Explorar Catálogo</button>`
            );
        }

        return `
            <div class="glass-card card-padding">
                <h3 style="margin-bottom:1rem;">Historial de Participación y Evidencias</h3>
                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Desafío</th>
                                <th>Fecha</th>
                                <th>Recompensa</th>
                                <th>Evidencia Enviada</th>
                                <th>Estado</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${activities.map(act => `
                                <tr>
                                    <td><strong>${act.challengeTitle}</strong></td>
                                    <td style="color:var(--text-muted); font-size:0.85rem;">${act.date}</td>
                                    <td style="color:var(--color-eco-green); font-weight:700;">+${act.points} XP</td>
                                    <td style="font-size:0.85rem; color:var(--text-muted); max-width:260px;">
                                        ${act.evidence || '<em>Sin evidencia enviada aún</em>'}
                                    </td>
                                    <td>
                                        <span class="badge ${act.status === 'approved' ? 'badge-green' : act.status === 'pending' ? 'badge-warning' : 'badge-cyan'}">
                                            ${act.status === 'approved' ? 'APROBADO' : act.status === 'pending' ? 'EN REVISIÓN' : 'EN PROGRESO'}
                                        </span>
                                    </td>
                                    <td>
                                        ${act.status === 'in_progress'
                                            ? `<button class="btn btn-eco btn-sm" onclick="ChallengesModule.openEvidenceModal('${act.id}')">Subir Evidencia</button>`
                                            : `<span style="font-size:0.8rem; color:var(--text-muted);">—</span>`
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

    setTab(tab) {
        this.activeTab = tab;
        App.render();
    },

    onSearch(val) {
        this.searchQuery = val;
        App.render();
    },

    onFilterCat(val) {
        this.selectedCategory = val;
        App.render();
    },

    onFilterDiff(val) {
        this.selectedDifficulty = val;
        App.render();
    },

    joinChallenge(challengeId) {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const ch = db.challenges.find(c => c.id === challengeId);
        if (!ch) return;

        ch.participants += 1;
        db.activities.unshift({
            id: 'act' + Date.now(),
            userId: user.id,
            userName: user.name,
            challengeId: ch.id,
            challengeTitle: ch.title,
            status: 'in_progress',
            points: ch.points,
            date: new Date().toISOString().split('T')[0],
            evidence: ''
        });

        Store.saveData(db);
        UI.toast(`Te has unido al reto "${ch.title}". ¡Cumple la misión y sube tu evidencia!`, 'success');
        App.render();
    },

    openEvidenceModal(activityId) {
        const db = Store.getData();
        const act = db.activities.find(a => a.id === activityId);
        if (!act) return;

        UI.openModal(
            `<i class="fa-solid fa-camera" style="color:var(--color-cyan);"></i> Enviar Evidencia del Reto`,
            `
                <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1rem;">
                    Desafío: <strong style="color:var(--text-main);">${act.challengeTitle}</strong> (+${act.points} XP)
                </p>
                <form onsubmit="ChallengesModule.submitEvidence(event, '${act.id}')">
                    <div class="form-group">
                        <label class="form-label">Describe la acción ambiental realizada</label>
                        <textarea id="evidence-text" class="form-control" rows="3" required placeholder="Ej. Cronometré mis duchas en 4 minutos durante toda la semana..."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Adjuntar fotografía comprobante</label>
                        <input type="file" id="evidence-file" class="form-control" accept="image/*">
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.75rem; margin-top:1.25rem;">
                        <button type="button" class="btn btn-neon-outline" onclick="UI.closeModal()">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Enviar para Validación</button>
                    </div>
                </form>
            `
        );
    },

    submitEvidence(e, activityId) {
        e.preventDefault();
        const text = document.getElementById('evidence-text').value.trim();
        const fileInput = document.getElementById('evidence-file');
        const fileName = fileInput && fileInput.files.length > 0 ? ` [Foto: ${fileInput.files[0].name}]` : '';

        const db = Store.getData();
        const act = db.activities.find(a => a.id === activityId);
        if (!act) return;

        act.evidence = text + fileName;
        act.status = 'pending';
        act.date = new Date().toISOString().split('T')[0];

        Store.saveData(db);
        UI.closeModal();
        UI.toast('¡Evidencia enviada! Un administrador la revisará para acreditar tus puntos XP.', 'success');
        App.render();
    }
};