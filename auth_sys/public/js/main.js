const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authStage = document.querySelector('.auth-stage');
const authVideo = document.querySelector('.auth-video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let formAnimationTimer;

function syncVideoMotionPreference(preference = reducedMotion) {
    if (!authVideo) return;

    if (preference.matches) {
        authVideo.pause();
    } else if (authVideo.paused) {
        authVideo.play().catch(() => {});
    }
}

syncVideoMotionPreference();
reducedMotion.addEventListener?.('change', syncVideoMotionPreference);

function switchTab(tab) {
    if (!loginForm || !registerForm || !authStage || !['login', 'register'].includes(tab)) return;

    const showingLogin = tab === 'login';
    const nextForm = showingLogin ? loginForm : registerForm;

    window.clearTimeout(formAnimationTimer);
    document.querySelectorAll('.auth-form').forEach((form) => {
        form.classList.remove('is-entering');
    });

    document.querySelectorAll('.alert').forEach((alert) => {
        alert.hidden = true;
    });

    loginForm.classList.toggle('hidden', !showingLogin);
    registerForm.classList.toggle('hidden', showingLogin);
    document.querySelector('.auth-switch--login')?.classList.toggle('hidden', !showingLogin);
    document.querySelector('.auth-switch--register')?.classList.toggle('hidden', showingLogin);
    authStage.classList.toggle('auth-stage--login', showingLogin);
    authStage.classList.toggle('auth-stage--register', !showingLogin);

    void nextForm.offsetHeight;
    nextForm.classList.add('is-entering');
    formAnimationTimer = window.setTimeout(() => {
        nextForm.classList.remove('is-entering');
    }, 500);

    document.title = `${showingLogin ? 'Sign in' : 'Create your account'} | DairyMan`;
}
