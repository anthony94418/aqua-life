const RewardsModule = {
    viewTab: 'store', // 'store' | 'history'
    selectedCategory: 'ALL',

    render() {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const myRedemptions = db.redemptions.filter(r => r.userId === user.id);
        const categories = [...new Set(db.rewards.map(r => r.category))];

        const filteredRewards = db.rewards.filter(r =>
            this.selectedCategory === 'ALL' || r.category === this.selectedCategory
        );

        return `
            <!-- Cabecera y Saldo Disponible -->
            <div class="glass-card card-padding" style="margin-bottom:1.5rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1.25rem; border:var(--border-glass-bright);">
                <div>
                    <span class="badge badge-green"><i class="fa-solid fa-gift"></i> TIENDA DE IMPACTO SOSTENIBLE</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">AQUA REWARDS</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Transforma tu esfuerzo ecológico en productos sostenibles, certificados verificados e insignias exclusivas.
                    </p>
                </div>

                <div style="display:flex; align-items:center; gap:1.25rem; flex-wrap:wrap;">
                    <div style="padding:0.75rem 1.25rem; border-radius:var(--radius-sm); background:rgba(0,207,255,0.1); border:1px solid rgba(0,207,255,0.35); text-align:right;">
                        <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Saldo Disponible</div>
                        <div style="font-size:1.5rem; font-weight:700; font-family:'Space Grotesk',sans-serif; color:var(--color-cyan);">
                            <i class="fa-solid fa-bolt"></i> ${user.xp.toLocaleString()} XP
                        </div>
                    </div>

                    <div style="display:flex; gap:0.4rem; background:rgba(6,17,31,0.75); padding:0.4rem; border-radius:var(--radius-sm); border:var(--border-glass);">
                        <button class="btn btn-sm ${this.viewTab === 'store' ? 'btn-primary' : ''}" 
                                style="${this.viewTab !== 'store' ? 'background:transparent; color:var(--text-muted);' : ''}"
                                onclick="RewardsModule.switchTab('store')">Catálogo (${db.rewards.length})</button>
                        <button class="btn btn-sm ${this.viewTab === 'history' ? 'btn-primary' : ''}" 
                                style="${this.viewTab !== 'history' ? 'background:transparent; color:var(--text-muted);' : ''}"
                                onclick="RewardsModule.switchTab('history')">Mis Canjes (${myRedemptions.length})</button>
                    </div>
                </div>
            </div>

            ${this.viewTab === 'store' ? `
                <!-- Filtro de Categorías -->
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.5rem;">
                    <button class="btn btn-sm ${this.selectedCategory === 'ALL' ? 'btn-primary' : 'btn-neon-outline'}" onclick="RewardsModule.filterCat('ALL')">Todos</button>
                    ${categories.map(cat => `
                        <button class="btn btn-sm ${this.selectedCategory === cat ? 'btn-primary' : 'btn-neon-outline'}" onclick="RewardsModule.filterCat('${cat}')">${cat}</button>
                    `).join('')}
                </div>

                <!-- Grid de Recompensas -->
                <div class="grid-3">
                    ${filteredRewards.map(item => {
                        const canAfford = user.xp >= item.cost;
                        const hasStock = item.stock > 0;

                        return `
                            <div class="glass-card" style="overflow:hidden; display:flex; flex-direction:column;">
                                <div style="position:relative; height:190px;">
                                    <img src="${item.image}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover;">
                                    <span class="badge badge-cyan" style="position:absolute; top:0.75rem; left:0.75rem; background:rgba(6,17,31,0.88);">
                                        ${item.category}
                                    </span>
                                    <span class="badge ${hasStock ? 'badge-green' : 'badge-danger'}" style="position:absolute; top:0.75rem; right:0.75rem; background:rgba(6,17,31,0.88);">
                                        Stock: ${item.stock}
                                    </span>
                                </div>

                                <div style="padding:1.25rem; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                                    <div>
                                        <h3 style="font-size:1.1rem; margin-bottom:0.45rem;">${item.title}</h3>
                                        <p style="color:var(--text-muted); font-size:0.86rem; margin-bottom:1rem;">${item.desc}</p>
                                    </div>

                                    <div>
                                        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:0.75rem; border-top:var(--border-glass); margin-bottom:0.85rem;">
                                            <span style="font-size:0.82rem; color:var(--text-muted);">Costo de canje:</span>
                                            <span style="font-size:1.15rem; font-weight:700; font-family:'Space Grotesk',sans-serif; color:var(--color-turquoise);">
                                                ${item.cost.toLocaleString()} XP
                                            </span>
                                        </div>

                                        ${!hasStock
                                            ? `<button class="btn btn-danger" style="width:100%;" disabled>Agotado</button>`
                                            : canAfford
                                                ? `<button class="btn btn-primary" style="width:100%;" onclick="RewardsModule.confirmRedeem('${item.id}')"><i class="fa-solid fa-bag-shopping"></i> Canjear Recompensa</button>`
                                                : `<button class="btn btn-neon-outline" style="width:100%; opacity:0.65;" disabled>Te faltan ${(item.cost - user.xp).toLocaleString()} XP</button>`
                                        }
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : this.renderHistory(myRedemptions)}
        `;
    },

    renderHistory(myRedemptions) {
        if (myRedemptions.length === 0) {
            return UI.emptyState(
                'fa-ticket',
                'Aún no tienes canjes registrados',
                'Acumula puntos completando desafíos en AQUA CHALLENGE y canjea tu primera recompensa.'
            );
        }

        return `
            <div class="glass-card card-padding">
                <h3 style="margin-bottom:1rem;">Historial de Recompensas Canjeadas</h3>
                <div class="table-responsive">
                    <table class="aqua-table">
                        <thead>
                            <tr>
                                <th>Recompensa</th>
                                <th>Fecha de Canje</th>
                                <th>Puntos Invertidos</th>
                                <th>Código de Entrega</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${myRedemptions.map(r => `
                                <tr>
                                    <td><strong>${r.rewardTitle}</strong></td>
                                    <td style="color:var(--text-muted);">${r.date}</td>
                                    <td style="color:var(--color-cyan); font-weight:700;">-${r.cost.toLocaleString()} XP</td>
                                    <td><code style="background:rgba(0,229,192,0.15); color:var(--color-turquoise); padding:0.25rem 0.6rem; border-radius:6px; font-weight:700;">${r.code}</code></td>
                                    <td><span class="badge badge-green">Confirmado (Demo)</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    switchTab(tab) {
        this.viewTab = tab;
        App.render();
    },

    filterCat(cat) {
        this.selectedCategory = cat;
        App.render();
    },

    confirmRedeem(rewardId) {
        const db = Store.getData();
        const user = Store.getCurrentUser();
        const reward = db.rewards.find(r => r.id === rewardId);
        if (!reward) return;

        UI.openModal(
            '<i class="fa-solid fa-gift" style="color:var(--color-turquoise);"></i> Confirmar Canje de Recompensa',
            `
                <div style="text-align:center; margin-bottom:1rem;">
                    <img src="${reward.image}" style="width:120px; height:120px; object-fit:cover; border-radius:var(--radius-md); border:2px solid var(--color-cyan); margin-bottom:0.75rem;">
                    <h4>${reward.title}</h4>
                    <p style="font-size:0.85rem; color:var(--text-muted);">${reward.desc}</p>
                </div>
                <div style="padding:0.85rem; border-radius:var(--radius-sm); background:rgba(6,17,31,0.7); border:var(--border-glass); margin-bottom:1.25rem; font-size:0.88rem;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem;">
                        <span>Saldo actual:</span><strong>${user.xp.toLocaleString()} XP</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem; color:var(--color-danger);">
                        <span>Costo del premio:</span><strong>-${reward.cost.toLocaleString()} XP</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; padding-top:0.35rem; border-top:var(--border-glass); color:var(--color-eco-green);">
                        <span>Saldo restante:</span><strong>${(user.xp - reward.cost).toLocaleString()} XP</strong>
                    </div>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
                    <button class="btn btn-neon-outline" onclick="UI.closeModal()">Cancelar</button>
                    <button class="btn btn-primary" onclick="RewardsModule.executeRedeem('${reward.id}')">Confirmar Canje</button>
                </div>
            `
        );
    },

    executeRedeem(rewardId) {
        const db = Store.getData();
        const sessionUser = Store.getCurrentUser();
        const user = db.users.find(u => u.id === sessionUser.id);
        const reward = db.rewards.find(r => r.id === rewardId);

        if (!user || !reward || user.xp < reward.cost || reward.stock <= 0) {
            UI.toast('No se pudo completar el canje.', 'error');
            return;
        }

        user.xp -= reward.cost;
        reward.stock -= 1;

        const code = 'AQL-' + Math.floor(1000 + Math.random() * 9000);
        db.redemptions.unshift({
            id: 'red' + Date.now(),
            userId: user.id,
            rewardTitle: reward.title,
            cost: reward.cost,
            date: new Date().toISOString().split('T')[0],
            code
        });

        db.notifications.unshift({
            id: 'n' + Date.now(),
            userId: user.id,
            text: `¡Canjeaste "${reward.title}"! Código de retiro demo: ${code}.`,
            read: false,
            date: 'Ahora'
        });

        Store.saveData(db);
        UI.closeModal();
        UI.toast(`¡Canje exitoso! Código: ${code}`, 'success');
        this.viewTab = 'history';
        App.render();
    }
};