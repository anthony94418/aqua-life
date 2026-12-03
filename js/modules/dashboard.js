const DashboardModule = {
    render() {
        const user = Store.getCurrentUser();
        const db = Store.getData();
        const levelInfo = UI.getLevelInfo(user.xp);
        const userTeam = db.teams.find(t => t.id === user.teamId);

        // Actividades del usuario actual
        const myActivities = db.activities.filter(a => a.userId === user.id);
        const activeChallenges = myActivities.filter(a => a.status === 'active' || a.status === 'pending');

        // Notificaciones del usuario o globales
        const myNotifications = db.notifications.filter(n => n.userId === user.id || n.userId === 'all');

        // Desafíos recomendados (en los que aún no participa)
        const joinedIds = myActivities.map(a => a.challengeId);
        const recommendedChallenges = db.challenges.filter(c => !joinedIds.includes(c.id)).slice(0, 3);

        return `
            <!-- Cabecera de Perfil y Saludo -->
            <div class="glass-card card-padding" style="margin-bottom:1.5rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1.25rem; border:var(--border-glass-bright);">
                <div style="display:flex; align-items:center; gap:1.15rem; flex-wrap:wrap;">
                    <img src="${user.avatar}" alt="${user.name}" style="width:72px; height:72px; border-radius:50%; object-fit:cover; border:3px solid var(--color-cyan); box-shadow:var(--glow-cyan);">
                    <div>
                        <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                            <span class="badge badge-cyan">NIVEL ${levelInfo.current.level}: ${levelInfo.current.name.toUpperCase()}</span>
                            ${userTeam ? `<span class="badge badge-green">${userTeam.badge} ${userTeam.name}</span>` : ''}
                        </div>
                        <h1 style="font-size:1.65rem; margin:0.35rem 0 0.2rem;">¡Hola, ${user.name}! 👋</h1>
                        <p style="color:var(--text-muted); font-size:0.88rem;">
                            <i class="fa-solid fa-building-columns" style="color:var(--color-turquoise);"></i> ${user.university} • Miembro desde ${user.joined}
                        </p>
                    </div>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="Router.navigate('challenges')">
                        <i class="fa-solid fa-bullseye"></i> Explorar Desafíos
                    </button>
                    <button class="btn btn-neon-outline" onclick="Router.navigate('community')">
                        <i class="fa-solid fa-pen-to-square"></i> Publicar Logro
                    </button>
                </div>
            </div>

            <!-- 4 Tarjetas KPI Principales -->
            <div class="grid-4" style="margin-bottom:1.5rem;">
                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <span style="color:var(--text-muted); font-size:0.85rem;">Puntos Acumulados</span>
                        <i class="fa-solid fa-bolt" style="color:var(--color-cyan); font-size:1.2rem;"></i>
                    </div>
                    <div style="font-size:1.85rem; font-weight:700; font-family:'Space Grotesk',sans-serif; color:var(--color-cyan);">
                        ${user.xp.toLocaleString()} XP
                    </div>
                    <div style="font-size:0.78rem; color:var(--color-eco-green); margin-top:0.25rem;">
                        Canjeables en Aqua Rewards
                    </div>
                </div>

                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <span style="color:var(--text-muted); font-size:0.85rem;">Progreso de Nivel</span>
                        <i class="fa-solid fa-angles-up" style="color:var(--color-turquoise); font-size:1.2rem;"></i>
                    </div>
                    <div style="font-size:1.35rem; font-weight:700; font-family:'Space Grotesk',sans-serif; margin-bottom:0.5rem;">
                        ${levelInfo.progress}% <span style="font-size:0.8rem; font-weight:400; color:var(--text-muted);">
                        ${levelInfo.next ? `para Nv.${levelInfo.next.level}` : '¡Nivel Máximo!'}
                        </span>
                    </div>
                    <div class="progress-track">
                        <div class="progress-fill" style="width:${levelInfo.progress}%;"></div>
                    </div>
                </div>

                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <span style="color:var(--text-muted); font-size:0.85rem;">Racha Ecológica</span>
                        <i class="fa-solid fa-fire" style="color:#FF9F1C; font-size:1.2rem;"></i>
                    </div>
                    <div style="font-size:1.85rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">
                        ${user.streak} días
                    </div>
                    <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.25rem;">
                        ¡Mantén tu ritmo diario!
                    </div>
                </div>

                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <span style="color:var(--text-muted); font-size:0.85rem;">Medallas Obtenidas</span>
                        <i class="fa-solid fa-medal" style="color:#FFD166; font-size:1.2rem;"></i>
                    </div>
                    <div style="font-size:1.85rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">
                        ${user.badges.length} / ${db.badges.length}
                    </div>
                    <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.25rem;">
                        Insignias verificadas
                    </div>
                </div>
            </div>

            <!-- Fila Central: Retos Activos + Notificaciones -->
            <div class="grid-2" style="margin-bottom:1.5rem;">
                <!-- Retos Activos -->
                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <h3><i class="fa-solid fa-list-check" style="color:var(--color-cyan);"></i> Mis Retos en Curso</h3>
                        <button class="btn btn-neon-outline btn-sm" onclick="Router.navigate('challenges')">Ver todos</button>
                    </div>

                    ${activeChallenges.length === 0 ? `
                        <div style="text-align:center; padding:1.5rem 0; color:var(--text-muted);">
                            <p style="margin-bottom:0.85rem;">Aún no tienes retos activos en progreso.</p>
                            <button class="btn btn-primary btn-sm" onclick="Router.navigate('challenges')">Unirme a un Desafío</button>
                        </div>
                    ` : `
                        <div style="display:flex; flex-direction:column; gap:0.85rem;">
                            ${activeChallenges.map(act => `
                                <div style="padding:0.9rem; border-radius:var(--radius-sm); background:rgba(6,17,31,0.65); border:var(--border-glass); display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap;">
                                    <div>
                                        <div style="font-weight:700; font-size:0.95rem;">${act.challengeTitle}</div>
                                        <div style="font-size:0.8rem; color:var(--text-muted);">Recompensa: <strong style="color:var(--color-eco-green);">+${act.points} XP</strong> • Fecha: ${act.date}</div>
                                    </div>
                                    <div>
                                        ${act.status === 'active'
                                            ? `<button class="btn btn-eco btn-sm" onclick="Router.navigate('challenges')">Subir Evidencia</button>`
                                            : `<span class="badge badge-warning"><i class="fa-solid fa-hourglass-half"></i> En Revisión</span>`
                                        }
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>

                <!-- Notificaciones -->
                <div class="glass-card card-padding">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <h3><i class="fa-solid fa-bell" style="color:var(--color-turquoise);"></i> Notificaciones</h3>
                        <button class="btn btn-neon-outline btn-sm" onclick="DashboardModule.markAllRead()">Marcar leídas</button>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:0.75rem; max-height:240px; overflow-y:auto;">
                        ${myNotifications.map(n => `
                            <div style="padding:0.8rem; border-radius:var(--radius-sm); background:${n.read ? 'rgba(6,17,31,0.45)' : 'rgba(0,207,255,0.1)'}; border-left:3px solid ${n.read ? 'var(--text-muted)' : 'var(--color-cyan)'};">
                                <div style="font-size:0.88rem;">${n.text}</div>
                                <div style="font-size:0.74rem; color:var(--text-muted); margin-top:0.25rem;">${n.date}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Fila Inferior: Medallas + Recomendaciones + Historial -->
            <div class="grid-2">
                <!-- Vitrina de Medallas -->
                <div class="glass-card card-padding">
                    <h3 style="margin-bottom:1rem;"><i class="fa-solid fa-award" style="color:#FFD166;"></i> Vitrina de Medallas</h3>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(120px, 1fr)); gap:0.75rem;">
                        ${db.badges.map(b => {
                            const unlocked = user.badges.includes(b.id);
                            return `
                                <div style="padding:0.85rem 0.5rem; text-align:center; border-radius:var(--radius-sm); background:rgba(6,17,31,0.65); border:1px solid ${unlocked ? 'rgba(0,229,192,0.4)' : 'rgba(255,255,255,0.06)'}; opacity:${unlocked ? '1' : '0.42'};" title="${b.desc}">
                                    <i class="fa-solid ${b.icon}" style="font-size:1.5rem; color:${unlocked ? b.color : 'var(--text-muted)'}; margin-bottom:0.45rem;"></i>
                                    <div style="font-size:0.78rem; font-weight:700;">${b.name}</div>
                                    <div style="font-size:0.68rem; color:var(--text-muted);">${unlocked ? 'Desbloqueada' : 'Bloqueada'}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Recomendaciones Personalizadas + Actividad Reciente -->
                <div class="glass-card card-padding">
                    <h3 style="margin-bottom:1rem;"><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--color-eco-green);"></i> Desafíos Recomendados para Ti</h3>
                    <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.25rem;">
                        ${recommendedChallenges.map(c => `
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.75rem; border-radius:var(--radius-sm); background:rgba(6,17,31,0.6); border:var(--border-glass);">
                                <div>
                                    <span class="badge badge-cyan" style="font-size:0.68rem; margin-bottom:0.25rem;">${c.category}</span>
                                    <div style="font-weight:700; font-size:0.9rem;">${c.title}</div>
                                    <div style="font-size:0.78rem; color:var(--text-muted);">${c.duration} • +${c.points} XP</div>
                                </div>
                                <button class="btn btn-primary btn-sm" onclick="Router.navigate('challenges')">Ir</button>
                            </div>
                        `).join('')}
                    </div>

                    <h4 style="font-size:0.95rem; margin-bottom:0.65rem; color:var(--text-muted);">Historial Reciente</h4>
                    ${myActivities.slice(0, 3).map(a => `
                        <div style="display:flex; justify-content:space-between; font-size:0.83rem; padding:0.45rem 0; border-bottom:1px solid rgba(255,255,255,0.06);">
                            <span>${a.challengeTitle}</span>
                            <span class="badge ${a.status === 'approved' ? 'badge-green' : a.status === 'pending' ? 'badge-warning' : 'badge-cyan'}">${a.status.toUpperCase()}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    markAllRead() {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        db.notifications.forEach(n => {
            if (n.userId === user.id || n.userId === 'all') n.read = true;
        });
        Store.saveData(db);
        UI.toast('Notificaciones marcadas como leídas.', 'success');
        App.render();
    }
};