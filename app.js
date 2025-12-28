function syncIdentity() {
    if (typeof SovereignConfig !== 'undefined') {
        const brand = document.getElementById('brand-target');
        if (brand) {
            brand.innerText = SovereignConfig.brandName;

        // Inject config-driven CSS variables
        document.documentElement.style.setProperty('--iris-size', SovereignConfig.irisSize || '200px');
        }
    }
}

// Immediate Load - No Splash State
document.addEventListener('DOMContentLoaded', syncIdentity);

window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--x', e.clientX + 'px');
    document.documentElement.style.setProperty('--y', e.clientY + 'px');
});

