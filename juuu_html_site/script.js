// ============================================
// INTERSECTION OBSERVER (FADE-IN)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});


// ============================================
// MUSIC PLAYER (AUTO PLAY)
// ============================================

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audio-player');
        this.playBtn = document.getElementById('play-btn');
        this.progressBar = document.getElementById('progress-bar');
        this.volumeSlider = document.getElementById('volume-slider');
        this.timeCurrent = document.querySelector('.time-current');
        this.timeTotal = document.querySelector('.time-total');

        this.isPlaying = false;
        this.musicPath = 'music/Es me aqui- louvor.mp3';

        this.init();
    }

    init() {
        this.audio.src = this.musicPath;
        this.audio.volume = 0.7;

        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.progressBar.addEventListener('input', e => this.seek(e));
        this.volumeSlider.addEventListener('input', e => this.changeVolume(e));

        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.onAudioEnd());

        // Autoplay
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updatePlayButton();
        }).catch(() => {
            console.warn('Autoplay bloqueado pelo navegador.');
        });
    }

    togglePlay() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.audio.play();
            this.isPlaying = true;
        }
        this.updatePlayButton();
    }

    updatePlayButton() {
        const svg = this.playBtn.querySelector('svg');
        svg.innerHTML = this.isPlaying
            ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
            : '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
    }

    seek(e) {
        this.audio.currentTime = (e.target.value / 100) * this.audio.duration;
    }

    changeVolume(e) {
        this.audio.volume = e.target.value / 100;
    }

    updateProgress() {
        if (!this.audio.duration) return;
        this.progressBar.value = (this.audio.currentTime / this.audio.duration) * 100;
        this.timeCurrent.textContent = this.formatTime(this.audio.currentTime);
    }

    updateDuration() {
        this.timeTotal.textContent = this.formatTime(this.audio.duration);
    }

    formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    onAudioEnd() {
        this.isPlaying = false;
        this.updatePlayButton();
        this.audio.currentTime = 0;
    }
}

document.addEventListener('DOMContentLoaded', () => new MusicPlayer());


// ============================================
// MODAIS (FRASES E IMAGENS)
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // FRASES
    const phraseModal = document.getElementById('phrase-modal');
    const phraseText = document.getElementById('modal-text');
    const phraseClose = phraseModal.querySelector('.modal-close');

    document.querySelectorAll('.phrase-card').forEach(card => {
        card.addEventListener('click', () => {
            phraseText.textContent = card.innerText;
            openModal(phraseModal);
        });
    });

    phraseClose.addEventListener('click', () => closeModal(phraseModal));
    phraseModal.addEventListener('click', e => {
        if (e.target === phraseModal) closeModal(phraseModal);
    });

    // IMAGENS
    const imageModal = document.getElementById('image-modal');
    const image = document.getElementById('modal-img');
    const imageClose = imageModal.querySelector('.modal-close');

    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => {
            image.src = img.src;
            openModal(imageModal);
        });
    });

    imageClose.addEventListener('click', () => closeModal(imageModal));
    imageModal.addEventListener('click', e => {
        if (e.target === imageModal) closeModal(imageModal);
    });
});

function openModal(modal) {
    modal.style.display = 'flex';
    requestAnimationFrame(() => modal.style.opacity = '1');
}

function closeModal(modal) {
    modal.style.opacity = '0';
    setTimeout(() => modal.style.display = 'none', 300);
}
