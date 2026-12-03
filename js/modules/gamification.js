const GamificationModule = {
    period: 'general', // 'weekly' | 'monthly' | 'general'

    render() {
        const db = Store.getData();
        const currentUser = Store.getCurrentUser();
        const levelInfo = UI.getLevelInfo(currentUser.xp);

        // Calcular puntajes según el período seleccionado
        const rankedUsers = db.users
            .filter(u => u.status === 'active')
            .map(u => {
                let displayXP = u.xp;
                if (this.period === 'weekly') {
                    // Simulación coherente basada en racha y fracción de XP
                    displayXP = Math.round(u.xp * 0.18 + u.streak * 25);
                } else if (this.period === 'monthly') {
                    displayXP = Math.round(u.xp * 0.52 + u.streak * 15);
                }
                return { ...u, displayXP };
            })
            .sort((a, b) => b.displayXP - a.displayXP);

        const top3 = rankedUsers.slice(0, 3);
        const myRankIndex = rankedUsers.findIndex(u => u.id === currentUser.id);

        return `
            <!-- Cabecera y Selector de Período -->
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1.5rem;">
                <div>
                    <span class="badge badge-cyan"><i class="fa-solid fa-ranking-star"></i> SISTEMA DE GAMIFICACIÓN</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">Rankings, Niveles & Medallas</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Tu posición actual: <strong style="color:var(--color-eco-green);">#${myRankIndex >= 0 ? myRankIndex + 1 : '-'}</strong> • ${currentUser.xp.toLocaleString()} XP Totales
                    </p>
                </div>

                <!-- Tabs Semanal / Mensual / General -->
                <div style="display:flex; gap:0.4rem; background:rgba(6,17,31,0.75); padding:0.4rem; border-radius:var(--radius-sm); border:var(--border-glass);">
                    <button class="btn btn-sm ${this.period === 'weekly' ? 'btn-primary' : ''}" 
                            style="${this.period !== 'weekly' ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="GamificationModule.setPeriod('weekly')">Semanal</button>
                    <button class="btn btn-sm ${this.period === 'monthly' ? 'btn-primary' : ''}" 
                            style="${this.period !== 'monthly' ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="GamificationModule.setPeriod('monthly')">Mensual</button>
                    <button class="btn btn-sm ${this.period === 'general' ? 'btn-primary' : ''}" 
                            style="${this.period !== 'general' ? 'background:transparent; color:var(--text-muted);' : ''}"
                            onclick="GamificationModule.setPeriod('general')">General</button>
                </div>
            </div>

            <!-- Podio Top 3 -->
            <div class="grid-3" style="margin-bottom:1.75rem;">
                ${top3.map((u, idx) => {
                    const medals = [
                        { rank: '#1 ORO', color: '#FFD166', icon: 'fa-crown' },
                        { rank: '#2 PLATA', color: '#00CFFF', icon: 'fa-medal' },
                        { rank: '#3 BRONCE', color: '#00E5C0', icon: 'fa-award' }
                    ][idx];
                    const team = db.teams.find(t => t.id === u.teamId);

                    return `
                        <div class="glass-card card-padding" style="text-align:center; border-color:${medals.color}55; position:relative;">
                            <span class="badge" style="background:${medals.color}22; color:${medals.color}; border:1px solid ${medals.color}66; margin-bottom:0.85rem;">
                                <i class="fa-solid ${medals.icon}"></i> ${medals.rank}
                            </span>
                            <div>
                                <img src="${u.avatar}" alt="${u.name}" style="width:76px; height:76px; border-radius:50%; object-fit:cover; border:3px solid ${medals.color}; margin-bottom:0.65rem;">
                            </div>
                            <h3 style="font-size:1.1rem; margin-bottom:0.2rem;">${u.name}</h3>
                            <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.65rem;">${team ? team.badge + ' ' + team.name : u.university}</div>
                            <div style="font-size:1.45rem; font-weight:700; font-family:'Space Grotesk',sans-serif; color:${medals.color};">
                                ${u.displayXP.toLocaleString()} XP
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            <!-- Tabla Completa de Clasificación + Panel de Niveles y Racha -->
            <div class="grid-2" style="grid-template-columns: 1.45fr 0.85fr; align-items:start;">
                <!-- Tabla Ranking -->
                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <h3>Tabla de Líderes (${this.period === 'weekly' ? 'Semana Actual' : this.period === 'monthly' ? 'Mes Actual' : 'Histórico Global'})</h3>
                        <span class="badge badge-cyan">${rankedUsers.length} Participantes</span>
                    </div>
                    <div class="table-responsive" style="max-height:480px; overflow-y:auto;">
                        <table class="aqua-table">
                            <thead>
                                <tr>
                                    <th>Pos</th>
                                    <th>Eco-Líder</th>
                                    <th>Nivel</th>
                                    <th>Racha</th>
                                    <th>Puntos</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rankedUsers.map((u, idx) => {
                                    const isMe = u.id === currentUser.id;
                                    const uLvl = UI.getLevelInfo(u.xp).current;
                                    return `
                                        <tr style="${isMe ? 'background:rgba(0,229,192,0.12);' : ''}">
                                            <td><strong>#${idx + 1}</strong></td>
                                            <td>
                                                <div style="display:flex; align-items:center; gap:0.65rem;">
                                                    <img src="${u.avatar}" style="width:32px; height:32px; border-radius:50%; object-fit:cover;">
                                                    <div>
                                                        <div style="font-weight:600; font-size:0.88rem;">
                                                            ${u.name} ${isMe ? '<span class="badge badge-green" style="font-size:0.65rem;">TÚ</span>' : ''}
                                                        </div>
                                                        <div style="font-size:0.74rem; color:var(--text-muted);">${u.university}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-cyan" style="font-size:0.7rem;">Nv.${uLvl.level}</span></td>
                                            <td style="font-size:0.85rem;"><i class="fa-solid fa-fire" style="color:#FF9F1C;"></i> ${u.streak}d</td>
                                            <td style="color:var(--color-eco-green); font-weight:700;">${u.displayXP.toLocaleString()} XP</td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Columna Derecha: Ruta de Niveles + Racha + Medallas -->
                <div style="display:flex; flex-direction:column; gap:1.25rem;">
                    <!-- Racha Diaria Interactiva -->
                    <div class="glass-card card-padding" style="border-color:rgba(255,159,28,0.4);">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                            <h3 style="font-size:1.05rem;"><i class="fa-solid fa-fire" style="color:#FF9F1C;"></i> Racha Ecológica</h3>
                            <span class="badge badge-warning">${currentUser.streak} Días</span>
                        </div>
                        <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:1rem;">
                            Registra tu compromiso ambiental diario para mantener tu racha activa y sumar +25 XP extra.
                        </p>
                        <button class="btn btn-primary btn-sm" style="width:100%;" onclick="GamificationModule.dailyCheckIn()">
                            <i class="fa-solid fa-calendar-check"></i> Registrar Check-in Hoy (+25 XP)
                        </button>
                    </div>

                    <!-- Progresión de Niveles -->
                    <div class="glass-card card-padding">
                        <h3 style="font-size:1.05rem; margin-bottom:0.85rem;"><i class="fa-solid fa-layer-group" style="color:var(--color-cyan);"></i> Niveles del Sistema</h3>
                        <div style="display:flex; flex-direction:column; gap:0.65rem;">
                            ${AQUA_CONFIG.LEVELS.map(lvl => {
                                const reached = currentUser.xp >= lvl.minXP;
                                const isCurrent = levelInfo.current.level === lvl.level;
                                return `
                                    <div style="padding:0.65rem 0.85rem; border-radius:var(--radius-sm); background:${isCurrent ? 'rgba(0,207,255,0.14)' : 'rgba(6,17,31,0.55)'}; border:1px solid ${isCurrent ? 'var(--color-cyan)' : 'rgba(255,255,255,0.06)'}; display:flex; justify-content:space-between; align-items:center;">
                                        <div>
                                            <div style="font-size:0.86rem; font-weight:700; color:${reached ? 'var(--text-main)' : 'var(--text-muted)'};">
                                                Nivel ${lvl.level}: ${lvl.name}
                                            </div>
                                            <div style="font-size:0.74rem; color:var(--text-muted);">Desde ${lvl.minXP.toLocaleString()} XP</div>
                                        </div>
                                        ${reached
                                            ? '<i class="fa-solid fa-circle-check" style="color:var(--color-eco-green);"></i>'
                                            : '<i class="fa-solid fa-lock" style="color:var(--text-muted); opacity:0.5;"></i>'
                                        }
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <!-- Resumen Medallas -->
                    <div class="glass-card card-padding">
                        <h3 style="font-size:1.05rem; margin-bottom:0.75rem;"><i class="fa-solid fa-medal" style="color:#FFD166;"></i> Insignias (${currentUser.badges.length}/${db.badges.length})</h3>
                        <div style="display:flex; flex-direction:column; gap:0.55rem;">
                            ${db.badges.map(b => {
                                const hasIt = currentUser.badges.includes(b.id);
                                return `
                                    <div style="display:flex; align-items:center; gap:0.65rem; opacity:${hasIt ? '1' : '0.45'}; font-size:0.82rem;">
                                        <i class="fa-solid ${b.icon}" style="color:${b.color}; width:18px; text-align:center;"></i>
                                        <div style="flex:1;">
                                            <strong>${b.name}</strong>: <span style="color:var(--text-muted);">${b.desc}</span>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setPeriod(p) {
        this.period = p;
        App.render();
    },

    dailyCheckIn() {
        const db = Store.getData();
        const sessionUser = Store.getCurrentUser();
        const user = db.users.find(u => u.id === sessionUser.id);
        if (!user) return;

        user.streak += 1;
        user.xp += 25;

        // Desbloquear medalla de racha si llega a 7 días
        if (user.streak >= 7 && !user.badges.includes('b2')) {
            user.badges.push('b2');
            UI.toast('¡Desbloqueaste la medalla "Racha Imparable"!', 'success');
        }

        // Sumar también al equipo del usuario
        const team = db.teams.find(t => t.id === user.teamId);
        if (team) team.points += 25;

        Store.saveData(db);
        UI.toast(`¡Check-in completado! Racha: ${user.streak} días (+25 XP)`, 'success');
        App.render();
    }
};