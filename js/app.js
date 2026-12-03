const App = {
    init() {
        const closeBtn = document.getElementById('modal-close');
        const overlay = document.getElementById('modal-overlay');
        if (closeBtn) closeBtn.addEventListener('click', () => UI.closeModal());
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) UI.closeModal();
            });
        }

        const activeUser = Store.getCurrentUser();
        Router.currentRoute = activeUser ? (activeUser.role === 'admin' ? 'admin' : 'dashboard') : 'landing';
        this.render();
    },

    resetDemoData() {
        Store.resetToDemo();
        UI.toast('Base de datos restaurada a los valores iniciales.', 'success');
        Router.navigate('landing');
    },

    render() {
        const appContainer = document.getElementById('app');
        const route = Router.currentRoute;
        const user = Store.getCurrentUser();

        if (route === 'landing') {
            appContainer.innerHTML = LandingModule.render();
            return;
        }

        if (route === 'login') {
            appContainer.innerHTML = AuthModule.render();
            return;
        }

        if (!user) {
            UI.toast('Inicia sesión con tu cuenta para acceder.', 'warning');
            appContainer.innerHTML = AuthModule.render();
            return;
        }

        switch (route) {
            case 'dashboard':
                appContainer.innerHTML = UI.renderAppShell('dashboard', 'Dashboard Personal', DashboardModule.render());
                break;
            case 'challenges':
                appContainer.innerHTML = UI.renderAppShell('challenges', 'Aqua Challenge', ChallengesModule.render());
                break;
            case 'gamification':
                appContainer.innerHTML = UI.renderAppShell('gamification', 'Ranking & Gamificación', GamificationModule.render());
                break;
            case 'league':
                appContainer.innerHTML = UI.renderAppShell('league', 'Aqua League', LeagueModule.render());
                break;
            case 'rewards':
                appContainer.innerHTML = UI.renderAppShell('rewards', 'Aqua Rewards', RewardsModule.render());
                break;
            case 'community':
                appContainer.innerHTML = UI.renderAppShell('community', 'Aqua Community', CommunityModule.render());
                break;
            case 'aqua-ai':
                appContainer.innerHTML = UI.renderAppShell('aqua-ai', 'Aqua AI Assistant', AquaAIModule.render());
                break;
            case 'planet3d':
                appContainer.innerHTML = UI.renderAppShell('planet3d', 'Mapa 3D Ciudad del Cusco', Planet3DModule.render());
                Planet3DModule.initScene();
                break;
            case 'eco-impact':
                appContainer.innerHTML = UI.renderAppShell('eco-impact', 'Eco Impact', EcoImpactModule.render());
                EcoImpactModule.initCharts();
                break;
            case 'admin':
                appContainer.innerHTML = UI.renderAppShell('admin', 'Panel Administrativo', AdminModule.render());
                break;
            default:
                appContainer.innerHTML = UI.renderAppShell('dashboard', 'Dashboard Personal', DashboardModule.render());
        }
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());