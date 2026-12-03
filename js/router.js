const Router = {
    currentRoute: 'landing',

    navigate(route) {
        this.currentRoute = route;
        const sb = document.getElementById('app-sidebar');
        if (sb) sb.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        App.render();
    }
};