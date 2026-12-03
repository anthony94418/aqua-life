const CommunityModule = {
    render() {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const levelInfo = UI.getLevelInfo(user.xp);

        return `
            <div style="max-width:860px; margin:0 auto;">
                <!-- Cabecera -->
                <div style="margin-bottom:1.5rem;">
                    <span class="badge badge-cyan"><i class="fa-solid fa-earth-americas"></i> RED DE ACCIÓN AMBIENTAL</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">AQUA COMMUNITY</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Comparte tus avances, inspira a la comunidad y conecta con otros guardianes del agua.
                    </p>
                </div>

                <!-- Caja para Crear Nueva Publicación -->
                <div class="glass-card card-padding" style="margin-bottom:1.75rem; border:var(--border-glass-bright);">
                    <form onsubmit="CommunityModule.createPost(event)">
                        <div style="display:flex; gap:0.85rem; align-items:flex-start;">
                            <img src="${user.avatar}" alt="${user.name}" style="width:44px; height:44px; border-radius:50%; object-fit:cover; border:2px solid var(--color-cyan);">
                            <div style="flex:1;">
                                <textarea id="post-content" class="form-control" rows="3" required placeholder="¿Qué acción ecológica realizaste hoy, ${user.name.split(' ')[0]}?"></textarea>
                                
                                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem; margin-top:0.85rem;">
                                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                                        <select id="post-image-preset" class="form-control" style="padding:0.45rem 0.75rem; font-size:0.82rem; max-width:230px;">
                                            <option value="">Sin fotografía adjunta</option>
                                            <option value="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600">📷 Foto: Conservación de Agua</option>
                                            <option value="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600">📷 Foto: Jornada de Reciclaje</option>
                                            <option value="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600">📷 Foto: Siembra de Árboles</option>
                                        </select>

                                        <button type="button" class="btn btn-neon-outline btn-sm" onclick="CommunityModule.fillAchievement(${user.xp}, '${levelInfo.current.name}')">
                                            <i class="fa-solid fa-trophy"></i> Compartir mi Logro
                                        </button>
                                    </div>

                                    <button type="submit" class="btn btn-primary btn-sm">
                                        <i class="fa-solid fa-paper-plane"></i> Publicar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                <!-- Feed de Publicaciones -->
                <div style="display:flex; flex-direction:column; gap:1.35rem;">
                    ${db.posts.map(post => {
                        const isLiked = post.likedBy && post.likedBy.includes(user.id);
                        return `
                            <article class="glass-card card-padding">
                                <!-- Autor -->
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
                                    <div style="display:flex; align-items:center; gap:0.75rem; cursor:pointer;" onclick="CommunityModule.openUserProfile('${post.userId}')">
                                        <img src="${post.userAvatar}" alt="${post.userName}" style="width:42px; height:42px; border-radius:50%; object-fit:cover; border:2px solid var(--color-turquoise);">
                                        <div>
                                            <div style="font-weight:700; font-size:0.95rem; color:var(--text-main);">${post.userName}</div>
                                            <div style="font-size:0.76rem; color:var(--text-muted);">${post.date} • Ver perfil</div>
                                        </div>
                                    </div>
                                    <span class="badge badge-green" style="font-size:0.7rem;">Eco-Post</span>
                                </div>

                                <!-- Contenido -->
                                <p style="font-size:0.95rem; margin-bottom:${post.image ? '1rem' : '0.85rem'}; line-height:1.6;">
                                    ${post.content}
                                </p>

                                ${post.image ? `
                                    <div style="margin-bottom:1rem; border-radius:var(--radius-sm); overflow:hidden;">
                                        <img src="${post.image}" alt="Actividad comunitaria" style="width:100%; max-height:340px; object-fit:cover; display:block;">
                                    </div>
                                ` : ''}

                                <!-- Barra de Interacción (Likes y Comentarios) -->
                                <div style="display:flex; align-items:center; gap:1rem; padding-top:0.75rem; border-top:var(--border-glass); margin-bottom:0.85rem;">
                                    <button class="btn btn-sm ${isLiked ? 'btn-eco' : 'btn-neon-outline'}" onclick="CommunityModule.toggleLike('${post.id}')">
                                        <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i> Me gusta (${post.likes})
                                    </button>
                                    <span style="font-size:0.84rem; color:var(--text-muted);">
                                        <i class="fa-regular fa-comment"></i> ${post.comments.length} comentarios
                                    </span>
                                </div>

                                <!-- Sección de Comentarios -->
                                <div style="background:rgba(6,17,31,0.55); border-radius:var(--radius-sm); padding:0.85rem;">
                                    ${post.comments.length > 0 ? `
                                        <div style="display:flex; flex-direction:column; gap:0.5rem; margin-bottom:0.75rem;">
                                            ${post.comments.map(c => `
                                                <div style="font-size:0.84rem; padding:0.45rem 0.65rem; background:rgba(255,255,255,0.03); border-radius:6px;">
                                                    <strong style="color:var(--color-cyan);">${c.user}:</strong> ${c.text}
                                                </div>
                                            `).join('')}
                                        </div>
                                    ` : ''}

                                    <form onsubmit="CommunityModule.addComment(event, '${post.id}')" style="display:flex; gap:0.5rem;">
                                        <input type="text" id="comment-input-${post.id}" class="form-control" style="padding:0.45rem 0.8rem; font-size:0.84rem;" required placeholder="Escribe un comentario de apoyo...">
                                        <button type="submit" class="btn btn-neon-outline btn-sm">Enviar</button>
                                    </form>
                                </div>
                            </article>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    fillAchievement(xp, levelName) {
        const textarea = document.getElementById('post-content');
        if (textarea) {
            textarea.value = `🌊 ¡Nuevo hito alcanzado en AQUA LIFE! Ya soy "${levelName}" con ${xp.toLocaleString()} XP acumulados protegiendo nuestros recursos hídricos. #CadaGotaCuenta`;
        }
    },

    createPost(e) {
        e.preventDefault();
        const content = document.getElementById('post-content').value.trim();
        const image = document.getElementById('post-image-preset').value;
        if (!content) return;

        const db = Store.getData();
        const user = Store.getCurrentUser();

        db.posts.unshift({
            id: 'p' + Date.now(),
            userId: user.id,
            userName: user.name,
            userAvatar: user.avatar,
            content,
            image,
            likes: 1,
            likedBy: [user.id],
            date: 'Justo ahora',
            comments: []
        });

        Store.saveData(db);
        UI.toast('¡Tu publicación ya está visible en Aqua Community!', 'success');
        App.render();
    },

    toggleLike(postId) {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const post = db.posts.find(p => p.id === postId);
        if (!post) return;

        if (!post.likedBy) post.likedBy = [];
        const idx = post.likedBy.indexOf(user.id);

        if (idx >= 0) {
            post.likedBy.splice(idx, 1);
            post.likes = Math.max(0, post.likes - 1);
        } else {
            post.likedBy.push(user.id);
            post.likes += 1;
        }

        Store.saveData(db);
        App.render();
    },

    addComment(e, postId) {
        e.preventDefault();
        const input = document.getElementById(`comment-input-${postId}`);
        const text = input ? input.value.trim() : '';
        if (!text) return;

        const db = Store.getData();
        const user = Store.getCurrentUser();
        const post = db.posts.find(p => p.id === postId);
        if (!post) return;

        post.comments.push({
            user: user.name,
            text
        });

        Store.saveData(db);
        UI.toast('Comentario añadido.', 'success');
        App.render();
    },

    openUserProfile(userId) {
        const db = Store.getData();
        const target = db.users.find(u => u.id === userId);
        if (!target) {
            UI.toast('Perfil de usuario de demostración.', 'info');
            return;
        }

        const team = db.teams.find(t => t.id === target.teamId);
        const lvl = UI.getLevelInfo(target.xp).current;

        UI.openModal(
            `<i class="fa-solid fa-id-card" style="color:var(--color-cyan);"></i> Perfil Comunitario`,
            `
                <div style="text-align:center; margin-bottom:1rem;">
                    <img src="${target.avatar}" style="width:82px; height:82px; border-radius:50%; object-fit:cover; border:3px solid var(--color-turquoise); margin-bottom:0.65rem;">
                    <h3>${target.name}</h3>
                    <p style="font-size:0.85rem; color:var(--text-muted);">${target.university}</p>
                    <div style="margin-top:0.5rem;">
                        <span class="badge badge-cyan">Nivel ${lvl.level}: ${lvl.name}</span>
                        ${team ? `<span class="badge badge-green">${team.badge} ${team.name}</span>` : ''}
                    </div>
                </div>
                <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:0.65rem; text-align:center;">
                    <div style="padding:0.7rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm);">
                        <div style="font-weight:700; color:var(--color-cyan);">${target.xp.toLocaleString()}</div>
                        <div style="font-size:0.72rem; color:var(--text-muted);">Puntos XP</div>
                    </div>
                    <div style="padding:0.7rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm);">
                        <div style="font-weight:700; color:#FF9F1C;">${target.streak} días</div>
                        <div style="font-size:0.72rem; color:var(--text-muted);">Racha</div>
                    </div>
                    <div style="padding:0.7rem; background:rgba(6,17,31,0.7); border-radius:var(--radius-sm);">
                        <div style="font-weight:700; color:#FFD166;">${target.badges.length}</div>
                        <div style="font-size:0.72rem; color:var(--text-muted);">Medallas</div>
                    </div>
                </div>
            `
        );
    }
};