// ============================================
// MUSIC PLAYER
// ============================================
class MusicPlayer {
    constructor() {
        this.player       = document.getElementById('music-player');
        this.audio        = document.getElementById('audio-player');
        this.playBtn      = document.getElementById('play-btn');
        this.toggleBtn    = document.getElementById('player-toggle');
        this.progressBar  = document.getElementById('progress-bar');
        this.volumeSlider = document.getElementById('volume-slider');
        this.timeCurrent  = this.player?.querySelector('.time-current');
        this.timeTotal    = this.player?.querySelector('.time-total');

        if (!this.audio || !this.playBtn) return;

        this.isPlaying = false;
        this.musicPath = 'music/Es me aqui- louvor.mp3';

        this.init();
    }

    init() {
        this.audio.src = this.musicPath;
        this.audio.volume = 0.6;

        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.progressBar?.addEventListener('input', (e) => this.seek(e));
        this.volumeSlider?.addEventListener('input', (e) => this.changeVolume(e));
        this.toggleBtn?.addEventListener('click', () => {
            this.player.classList.toggle('is-collapsed');
        });

        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.onAudioEnd());

        this.tryAutoplay();
    }

    tryAutoplay() {
        const attempt = () => this.audio.play().then(() => {
            this.isPlaying = true;
            this.updatePlayButton();
            this.hidePrompt();
            return true;
        }).catch(() => false);

        attempt().then(ok => {
            if (ok) return;
            // Autoplay blocked. Show a small prompt and arm a one-shot gesture.
            this.showPrompt();
            const startOnGesture = () => {
                attempt();
                cleanup();
            };
            const cleanup = () => {
                ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(evt =>
                    window.removeEventListener(evt, startOnGesture, true)
                );
            };
            ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(evt =>
                window.addEventListener(evt, startOnGesture, { once: true, capture: true, passive: true })
            );
        });
    }

    showPrompt() {
        if (document.querySelector('.audio-prompt')) return;
        const p = document.createElement('button');
        p.className = 'audio-prompt is-visible';
        p.type = 'button';
        p.textContent = 'toque em qualquer lugar para a música começar';
        p.addEventListener('click', () => this.audio.play().then(() => {
            this.isPlaying = true;
            this.updatePlayButton();
            this.hidePrompt();
        }).catch(() => {}));
        document.body.appendChild(p);
    }

    hidePrompt() {
        document.querySelectorAll('.audio-prompt').forEach(el => el.remove());
    }

    togglePlay() {
        if (this.isPlaying) this.audio.pause();
        else this.audio.play();
        this.isPlaying = !this.isPlaying;
        this.updatePlayButton();
    }

    updatePlayButton() {
        const svg = this.playBtn.querySelector('svg');
        svg.innerHTML = this.isPlaying
            ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
            : '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        this.player?.classList.toggle('is-playing', this.isPlaying);
    }

    seek(e) {
        if (!this.audio.duration) return;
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
        if (isNaN(seconds)) return '0:00';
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
