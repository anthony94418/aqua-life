const EcoImpactModule = {
    charts: {},

    render() {
        const db = Store.getData();
        const activeUsers = db.users.filter(u => u.status === 'active').length;

        return `
            <div style="margin-bottom:1.5rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
                <div>
                    <span class="badge badge-green"><i class="fa-solid fa-chart-line"></i> MÉTRICAS DE SOSTENIBILIDAD</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">ECO IMPACT</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Consolidado cuantitativo del ahorro hídrico, reciclaje, reforestación y participación comunitaria en Cusco.
                    </p>
                </div>

                <button class="btn btn-primary btn-sm" onclick="EcoImpactModule.registerQuickImpact()">
                    <i class="fa-solid fa-plus"></i> Registrar Ahorro Hídrico (+50L)
                </button>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:1.15rem; margin-bottom:1.75rem;">
                <div class="glass-card card-padding">
                    <div style="color:var(--color-cyan); font-size:1.4rem; margin-bottom:0.4rem;"><i class="fa-solid fa-faucet-drip"></i></div>
                    <div style="font-size:1.65rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">${db.stats.waterSavedLiters.toLocaleString()} L</div>
                    <div style="font-size:0.82rem; color:var(--text-muted);">Litros de Agua Ahorrados</div>
                </div>

                <div class="glass-card card-padding">
                    <div style="color:var(--color-turquoise); font-size:1.4rem; margin-bottom:0.4rem;"><i class="fa-solid fa-recycle"></i></div>
                    <div style="font-size:1.65rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">${db.stats.wasteRecycledKg.toLocaleString()} kg</div>
                    <div style="font-size:0.82rem; color:var(--text-muted);">Residuos Reciclados</div>
                </div>

                <div class="glass-card card-padding">
                    <div style="color:var(--color-eco-green); font-size:1.4rem; margin-bottom:0.4rem;"><i class="fa-solid fa-tree"></i></div>
                    <div style="font-size:1.65rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">${db.stats.treesPlanted.toLocaleString()}</div>
                    <div style="font-size:0.82rem; color:var(--text-muted);">Árboles Plantados</div>
                </div>

                <div class="glass-card card-padding">
                    <div style="color:#FFD166; font-size:1.4rem; margin-bottom:0.4rem;"><i class="fa-solid fa-circle-check"></i></div>
                    <div style="font-size:1.65rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">${db.stats.challengesCompleted.toLocaleString()}</div>
                    <div style="font-size:0.82rem; color:var(--text-muted);">Retos Completados</div>
                </div>

                <div class="glass-card card-padding">
                    <div style="color:var(--color-cyan); font-size:1.4rem; margin-bottom:0.4rem;"><i class="fa-solid fa-users"></i></div>
                    <div style="font-size:1.65rem; font-weight:700; font-family:'Space Grotesk',sans-serif;">${activeUsers} / ${db.stats.activeCommunities}</div>
                    <div style="font-size:0.82rem; color:var(--text-muted);">Participantes / Comunidades</div>
                </div>
            </div>

            <div class="grid-2">
                <div class="glass-card card-padding">
                    <h3 style="font-size:1.05rem; margin-bottom:1rem;">
                        <i class="fa-solid fa-chart-area" style="color:var(--color-cyan);"></i> Evolución Mensual de Agua Ahorrada (Litros)
                    </h3>
                    <div style="height:280px; position:relative;">
                        <canvas id="chart-water-evolution"></canvas>
                    </div>
                </div>

                <div class="glass-card card-padding">
                    <h3 style="font-size:1.05rem; margin-bottom:1rem;">
                        <i class="fa-solid fa-chart-pie" style="color:var(--color-eco-green);"></i> Participación por Categoría Ambiental
                    </h3>
                    <div style="height:280px; position:relative;">
                        <canvas id="chart-category-dist"></canvas>
                    </div>
                </div>
            </div>
        `;
    },

    initCharts() {
        if (typeof Chart === 'undefined') return;
        const db = Store.getData();

        if (this.charts.water) this.charts.water.destroy();
        if (this.charts.categories) this.charts.categories.destroy();

        const ctxWater = document.getElementById('chart-water-evolution');
        if (ctxWater) {
            this.charts.water = new Chart(ctxWater, {
                type: 'line',
                data: {
                    labels: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
                    datasets: [{
                        label: 'Litros de Agua Conservados',
                        data: [185000, 240000, 310000, 375000, 430000, db.stats.waterSavedLiters],
                        borderColor: '#00CFFF',
                        backgroundColor: 'rgba(0, 207, 255, 0.16)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.38,
                        pointBackgroundColor: '#39E58C'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: '#F5FAFF' } }
                    },
                    scales: {
                        x: { ticks: { color: '#94B3D1' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                        y: { ticks: { color: '#94B3D1' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                    }
                }
            });
        }

        const ctxCat = document.getElementById('chart-category-dist');
        if (ctxCat) {
            const catTotals = AQUA_CONFIG.CATEGORIES.map(cat =>
                db.challenges
                    .filter(c => c.category === cat)
                    .reduce((acc, item) => acc + item.participants, 0)
            );

            this.charts.categories = new Chart(ctxCat, {
                type: 'doughnut',
                data: {
                    labels: AQUA_CONFIG.CATEGORIES,
                    datasets: [{
                        data: catTotals,
                        backgroundColor: ['#00CFFF', '#00E5C0', '#39E58C', '#0088CC', '#2EC4B6', '#FFD166'],
                        borderColor: '#06111F',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: { color: '#F5FAFF', font: { size: 11 } }
                        }
                    }
                }
            });
        }
    },

    registerQuickImpact() {
        const db = Store.getData();
        db.stats.waterSavedLiters += 50;
        db.stats.challengesCompleted += 1;
        Store.saveData(db);
        UI.toast('Impacto registrado: +50 Litros de agua conservados.', 'success');
        App.render();
    }
};