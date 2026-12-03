const LeagueModule = {
    selectedSeason: '2026-I',

    render() {
        const db = Store.getData();
        const user = Store.getCurrentUser();

        // Ordenar equipos por puntos colectivos (reflejando cualquier cambio en vivo)
        const sortedTeams = [...db.teams]
            .map(t => {
                // Ajuste visual leve si se consulta la temporada histórica previa
                const seasonPoints = this.selectedSeason === '2026-I'
                    ? t.points
                    : Math.round(t.points * 0.78);
                return { ...t, seasonPoints };
            })
            .sort((a, b) => b.seasonPoints - a.seasonPoints);

        const maxPoints = sortedTeams.length > 0 ? sortedTeams[0].seasonPoints : 1;
        const myTeam = sortedTeams.find(t => t.id === user.teamId);
        const myTeamRank = sortedTeams.findIndex(t => t.id === user.teamId) + 1;

        return `
            <!-- Banner de Temporada Aqua League -->
            <div class="glass-card card-padding" style="margin-bottom:1.5rem; border:var(--border-glass-bright); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1.25rem;">
                <div>
                    <div style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap; margin-bottom:0.4rem;">
                        <span class="badge badge-cyan"><i class="fa-solid fa-trophy"></i> LIGA INTERUNIVERSITARIA & COMUNITARIA</span>
                        <span class="badge badge-green">TEMPORADA ${this.selectedSeason} EN CURSO</span>
                    </div>
                    <h1 style="font-size:1.75rem; margin-bottom:0.25rem;">AQUA LEAGUE: Copa Ecosistema Azul</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        ${myTeam
                            ? `Tu equipo actual: <strong style="color:var(--color-turquoise);">${myTeam.badge} ${myTeam.name}</strong> (Posición <strong>#${myTeamRank}</strong> con ${myTeam.seasonPoints.toLocaleString()} pts)`
                            : 'Únete a un equipo universitario o comunitario para sumar puntos colectivos.'}
                    </p>
                </div>

                <!-- Selector de Temporada -->
                <div style="display:flex; flex-direction:column; gap:0.4rem; min-width:210px;">
                    <label style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">TEMPORADA DE COMPETENCIA</label>
                    <select class="form-control" onchange="LeagueModule.changeSeason(this.value)">
                        <option value="2026-I" ${this.selectedSeason === '2026-I' ? 'selected' : ''}>Temporada 2026-I (Actual)</option>
                        <option value="2025-II" ${this.selectedSeason === '2025-II' ? 'selected' : ''}>Temporada 2025-II (Histórica)</option>
                    </select>
                </div>
            </div>

            <!-- Tabla General de Clasificación de Equipos -->
            <div class="glass-card card-padding" style="margin-bottom:1.75rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.5rem;">
                    <h3><i class="fa-solid fa-shield-halved" style="color:var(--color-cyan);"></i> Clasificación Oficial de Equipos (${sortedTeams.length})</h3>
                    <span style="font-size:0.8rem; color:var(--text-muted);">Cada reto completado por un integrante suma puntos a su equipo</span>
                </div>

                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Posición</th>
                                <th>Equipo</th>
                                <th>Universidad / Comunidad</th>
                                <th>Región</th>
                                <th>Integrantes</th>
                                <th>Progreso Liga</th>
                                <th>Puntos Colectivos</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sortedTeams.map((team, idx) => {
                                const isMyTeam = team.id === user.teamId;
                                const pct = Math.round((team.seasonPoints / maxPoints) * 100);
                                let posBadge = `<span class="badge badge-cyan">#${idx + 1}</span>`;
                                if (idx === 0) posBadge = `<span class="badge" style="background:rgba(255,209,102,0.2); color:#FFD166; border:1px solid #FFD166;">🥇 #1</span>`;
                                if (idx === 1) posBadge = `<span class="badge" style="background:rgba(0,207,255,0.2); color:#00CFFF; border:1px solid #00CFFF;">🥈 #2</span>`;
                                if (idx === 2) posBadge = `<span class="badge" style="background:rgba(0,229,192,0.2); color:#00E5C0; border:1px solid #00E5C0;">🥉 #3</span>`;

                                return `
                                    <tr style="${isMyTeam ? 'background:rgba(57,229,140,0.09);' : ''}">
                                        <td>${posBadge}</td>
                                        <td>
                                            <strong style="font-size:0.95rem;">${team.badge} ${team.name}</strong>
                                            ${isMyTeam ? '<span class="badge badge-green" style="font-size:0.65rem; margin-left:0.35rem;">TU EQUIPO</span>' : ''}
                                        </td>
                                        <td style="color:var(--text-muted);">${team.institution}</td>
                                        <td><span style="font-size:0.82rem;">${team.region}</span></td>
                                        <td><i class="fa-solid fa-users" style="color:var(--color-turquoise);"></i> ${team.membersCount}</td>
                                        <td style="min-width:130px;">
                                            <div class="progress-track" style="height:7px;">
                                                <div class="progress-fill" style="width:${pct}%;"></div>
                                            </div>
                                        </td>
                                        <td style="color:var(--color-eco-green); font-weight:700; font-family:'Space Grotesk',sans-serif;">
                                            ${team.seasonPoints.toLocaleString()} pts
                                        </td>
                                        <td>
                                            <button class="btn btn-neon-outline btn-sm" onclick="LeagueModule.openTeamProfile('${team.id}')">
                                                Ver Perfil
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Tarjetas Rápidas de Equipos Destacados -->
            <h3 style="margin-bottom:1rem;"><i class="fa-solid fa-building-columns" style="color:var(--color-turquoise);"></i> Comunidades y Universidades Participantes</h3>
            <div class="grid-auto">
                ${sortedTeams.map((team, idx) => {
                    const isMyTeam = team.id === user.teamId;
                    return `
                        <div class="glass-card card-padding" style="display:flex; flex-direction:column; justify-content:space-between; border-color:${isMyTeam ? 'rgba(57,229,140,0.55)' : 'rgba(0,207,255,0.2)'};">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                                    <span style="font-size:1.85rem;">${team.badge}</span>
                                    <span class="badge ${idx < 3 ? 'badge-green' : 'badge-cyan'}">Puesto #${idx + 1}</span>
                                </div>
                                <h4 style="font-size:1.1rem; margin-bottom:0.25rem;">${team.name}</h4>
                                <div style="font-size:0.83rem; color:var(--text-muted); margin-bottom:0.85rem;">${team.institution} • ${team.region}</div>
                            </div>

                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem; padding:0.6rem 0; border-top:var(--border-glass); margin-bottom:0.75rem;">
                                    <span><strong>${team.membersCount}</strong> miembros</span>
                                    <span style="color:var(--color-eco-green); font-weight:700;">${team.seasonPoints.toLocaleString()} pts</span>
                                </div>
                                <div style="display:flex; gap:0.5rem;">
                                    <button class="btn btn-neon-outline btn-sm" style="flex:1;" onclick="LeagueModule.openTeamProfile('${team.id}')">Detalles</button>
                                    ${isMyTeam
                                        ? `<button class="btn btn-eco btn-sm" style="flex:1;" disabled><i class="fa-solid fa-check"></i> Tu Equipo</button>`
                                        : `<button class="btn btn-primary btn-sm" style="flex:1;" onclick="LeagueModule.joinTeam('${team.id}')">Unirme</button>`
                                    }
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    changeSeason(season) {
        this.selectedSeason = season;
        App.render();
    },

    openTeamProfile(teamId) {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const team = db.teams.find(t => t.id === teamId);
        if (!team) return;

        // Buscar integrantes reales registrados en db.users para este equipo
        const roster = db.users.filter(u => u.teamId === team.id && u.status === 'active');
        const isMyTeam = user.teamId === team.id;

        UI.openModal(
            `${team.badge} Perfil de Equipo: ${team.name}`,
            `
                <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:0.75rem; margin-bottom:1.25rem; text-align:center;">
                    <div style="padding:0.75rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm); border:var(--border-glass);">
                        <div style="font-size:1.2rem; font-weight:700; color:var(--color-eco-green);">${team.points.toLocaleString()}</div>
                        <div style="font-size:0.74rem; color:var(--text-muted);">Puntos Totales</div>
                    </div>
                    <div style="padding:0.75rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm); border:var(--border-glass);">
                        <div style="font-size:1.2rem; font-weight:700; color:var(--color-cyan);">${team.membersCount}</div>
                        <div style="font-size:0.74rem; color:var(--text-muted);">Integrantes</div>
                    </div>
                    <div style="padding:0.75rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm); border:var(--border-glass);">
                        <div style="font-size:0.95rem; font-weight:700; color:var(--color-turquoise); margin-top:0.2rem;">${team.region}</div>
                        <div style="font-size:0.74rem; color:var(--text-muted);">Región</div>
                    </div>
                </div>

                <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1rem;">
                    <strong>Institución / Comunidad:</strong> ${team.institution}
                </p>

                <h4 style="font-size:0.92rem; margin-bottom:0.65rem;">Integrantes Destacados (${roster.length} activos en demo)</h4>
                <div style="max-height:190px; overflow-y:auto; display:flex; flex-direction:column; gap:0.5rem; margin-bottom:1.25rem;">
                    ${roster.map(m => `
                        <div style="display:flex; justify-content:space-between; align-items:center; padding:0.55rem 0.75rem; background:rgba(6,17,31,0.6); border-radius:var(--radius-sm);">
                            <div style="display:flex; align-items:center; gap:0.6rem;">
                                <img src="${m.avatar}" style="width:28px; height:28px; border-radius:50%; object-fit:cover;">
                                <span style="font-size:0.85rem; font-weight:600;">${m.name}</span>
                            </div>
                            <span style="font-size:0.8rem; color:var(--color-eco-green); font-weight:700;">${m.xp.toLocaleString()} XP</span>
                        </div>
                    `).join('')}
                </div>

                <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
                    <button class="btn btn-neon-outline" onclick="UI.closeModal()">Cerrar</button>
                    ${isMyTeam
                        ? `<button class="btn btn-eco" disabled><i class="fa-solid fa-circle-check"></i> Ya perteneces a este equipo</button>`
                        : `<button class="btn btn-primary" onclick="UI.closeModal(); LeagueModule.joinTeam('${team.id}')"><i class="fa-solid fa-right-to-bracket"></i> Unirme a ${team.name}</button>`
                    }
                </div>
            `
        );
    },

    joinTeam(newTeamId) {
        const db = Store.getData();
        const sessionUser = Store.getCurrentUser();
        const user = db.users.find(u => u.id === sessionUser.id);
        if (!user || user.teamId === newTeamId) return;

        // Restar 1 miembro al equipo anterior y sumar 1 al nuevo
        const oldTeam = db.teams.find(t => t.id === user.teamId);
        const newTeam = db.teams.find(t => t.id === newTeamId);

        if (oldTeam && oldTeam.membersCount > 0) oldTeam.membersCount -= 1;
        if (newTeam) newTeam.membersCount += 1;

        user.teamId = newTeamId;

        db.notifications.unshift({
            id: 'n' + Date.now(),
            userId: user.id,
            text: `Ahora representas al equipo "${newTeam.name}" en Aqua League.`,
            read: false,
            date: 'Ahora'
        });

        Store.saveData(db);
        UI.toast(`¡Te uniste a ${newTeam.badge} ${newTeam.name}!`, 'success');
        App.render();
    }
};