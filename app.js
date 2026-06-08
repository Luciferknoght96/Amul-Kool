/**
 * Canvas Scroll Animation with Content Overlay
 * Maps scroll position relative to the animation wrapper,
 * keeping the canvas fixed in background.
 */

const TOTAL_FRAMES = 240;
const images = [];
let loadedCount = 0;

// DOM Elements
const loader = document.getElementById('loader');
const loaderProgress = document.getElementById('loader-progress');
const loaderBar = document.getElementById('loader-bar');
const canvas = document.getElementById('scroll-canvas');
const ctx = canvas.getContext('2d');

// Animation State
const animState = {
    currentFrame: 0,
    targetFrame: 0
};

/**
 * Padded number string generator (e.g., 1 -> "001")
 */
function padZero(num) {
    return num.toString().padStart(3, '0');
}

/**
 * Preload all 240 image frames
 */
function preloadImages() {
    return new Promise((resolve) => {
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = `Amul clips/ezgif-frame-${padZero(i)}.jpg`;
            
            img.onload = () => {
                loadedCount++;
                updateLoaderProgress(loadedCount);
                if (loadedCount === TOTAL_FRAMES) {
                    resolve();
                }
            };
            
            img.onerror = () => {
                console.error(`Failed to load frame: ${img.src}`);
                loadedCount++;
                updateLoaderProgress(loadedCount);
                if (loadedCount === TOTAL_FRAMES) {
                    resolve();
                }
            };
            
            images.push(img);
        }
    });
}

/**
 * Update the minimal loader view
 */
function updateLoaderProgress(count) {
    const percentage = Math.round((count / TOTAL_FRAMES) * 100);
    if (loaderProgress) loaderProgress.textContent = `${percentage}%`;
    if (loaderBar) loaderBar.style.width = `${percentage}%`;
}

/**
 * Scale and center image inside canvas (object-fit: cover equivalent)
 */
function drawFrame(frameIndex) {
    const img = images[frameIndex];
    if (!img || !img.complete) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth || 1920;
    const imgHeight = img.naturalHeight || 1080;

    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    
    const x = (canvasWidth / 2) - (imgWidth / 2) * scale;
    const y = (canvasHeight / 2) - (imgHeight / 2) * scale;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
}

/**
 * Handle canvas resize events
 */
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(Math.round(animState.currentFrame));
}

let lastScrollTime = 0;
let lastScrollTop = 0;

/**
 * Scroll listener mapping window scroll position relative to .scroll-anim-wrapper
 */
function handleScroll() {
    const wrapper = document.querySelector('.scroll-anim-wrapper');
    if (!wrapper) return;
    
    const scrollTop = window.scrollY;
    const wrapperHeight = wrapper.offsetHeight - window.innerHeight;
    
    let progress = 0;
    if (wrapperHeight > 0) {
        // Clamp progress between 0 and 1 so it locks on final frame once scrolled past wrapper
        progress = Math.max(0, Math.min(1, scrollTop / wrapperHeight));
    }
    
    animState.targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));

    // Calculate scroll speed & direction for the liquid swirl sound
    const now = Date.now();
    const deltaY = scrollTop - lastScrollTop;
    const timeDelta = now - lastScrollTime;

    if (timeDelta > 0 && Math.abs(deltaY) > 1) {
        const speed = Math.abs(deltaY) / timeDelta;
        const direction = deltaY > 0 ? 'down' : 'up';
        
        // Only trigger swirl sound when actively scrolling the pink liquid canvas area
        if (scrollTop <= wrapper.offsetHeight) {
            SoundEffects.playScrollSwirl(speed, direction, progress);
        } else {
            SoundEffects.stopScrollSwirl();
        }
    }

    lastScrollTop = scrollTop;
    lastScrollTime = now;

    // Handle Title Fading (Fade out complete at 30% scroll progress)
    const animText = document.querySelector('.scroll-anim-text');
    if (animText) {
        if (progress < 0.3) {
            const fadeRatio = progress / 0.3; // 0 at start, 1 at 30%
            animText.style.opacity = 1 - fadeRatio;
            animText.style.transform = `translate(-50%, -50%) translateY(${-fadeRatio * 30}px)`;
            animText.style.visibility = 'visible';
        } else {
            animText.style.opacity = 0;
            animText.style.visibility = 'hidden';
        }
    }

    // Handle Navbar Shadow Toggle
    const nav = document.getElementById('global-nav');
    if (nav) {
        if (scrollTop > 10) {
            nav.classList.add('shadow-md', 'bg-white/10', 'border-white/10');
            nav.classList.remove('shadow-none', 'bg-transparent', 'border-transparent');
        } else {
            nav.classList.remove('shadow-md', 'bg-white/10', 'border-white/10');
            nav.classList.add('shadow-none', 'bg-transparent', 'border-transparent');
        }
    }
}

/**
 * Linear Interpolation (lerp) loop for fluid transitions
 */
function animationLoop() {
    const diff = animState.targetFrame - animState.currentFrame;
    
    if (Math.abs(diff) > 0.01) {
        animState.currentFrame += diff * 0.08;
        animState.currentFrame = Math.max(0, Math.min(TOTAL_FRAMES - 1, animState.currentFrame));
        drawFrame(Math.round(animState.currentFrame));
    }
    
    requestAnimationFrame(animationLoop);
}

// Initial setup
window.addEventListener('DOMContentLoaded', async () => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    await preloadImages();
    
    // Fade out loader
    if (loader) {
        loader.classList.add('fade-out');
    }
    
    // Show first frame
    drawFrame(0);
    
    // Bind scroll and start animations
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    animationLoop();
    
    // Initialize components
    initFlavorTabs();
    initStoreLocator();
    initSoundEffects();
    initCustomCursor();
});

/**
 * Initialize Flavor Filtering Tabs
 */
function initFlavorTabs() {
    const tabs = document.querySelectorAll('#flavor-tabs .tab-btn');
    const cards = document.querySelectorAll('#flavor-grid .flavor-card');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filterValue = tab.getAttribute('data-filter');
            
            // Toggle tab active classes
            tabs.forEach(t => {
                t.classList.remove('active', 'border-primary', 'bg-primary-fixed', 'text-primary');
                t.classList.add('border-outline-variant', 'bg-surface', 'text-on-surface-variant');
            });
            tab.classList.add('active', 'border-primary', 'bg-primary-fixed', 'text-primary');
            tab.classList.remove('border-outline-variant', 'bg-surface', 'text-on-surface-variant');
            
            // Show/Hide cards
            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/**
 * Initialize Interactive Store Locator
 */
function initStoreLocator() {
    const filterBtns = document.querySelectorAll('#store-type-filters .store-filter-btn');
    const storeCards = document.querySelectorAll('#store-list-container .store-card');
    const mapPins = document.querySelectorAll('.map-pin');
    const searchInput = document.getElementById('store-search-input');
    const locateMeBtn = document.getElementById('locate-me-btn');
    
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const recenterBtn = document.getElementById('recenter-map');
    const recenterBtnMobile = document.getElementById('recenter-map-mobile');
    const mapViewport = document.getElementById('map-viewport');
    
    let currentFilter = 'all';
    let currentSearchQuery = '';
    
    // Zoom & pan states
    let zoomLevel = 1.0;
    const zoomStep = 0.2;
    const maxZoom = 2.0;
    const minZoom = 1.0;
    
    let panX = 0;
    let panY = 0;

    // Apply viewport transform
    function updateMapTransform() {
        if (mapViewport) {
            mapViewport.style.transform = `scale(${zoomLevel}) translate(${panX}px, ${panY}px)`;
        }
    }

    // Recenter map (reset zoom and pan)
    function resetMap() {
        zoomLevel = 1.0;
        panX = 0;
        panY = 0;
        updateMapTransform();
    }
    
    // Center offset coordinates for pins relative to container zoom
    const pinCoords = {
        colaba: { x: 20, y: 10 },
        fort: { x: -30, y: 55 },
        nariman: { x: 55, y: -25 }
    };
    
    function focusOnPin(pinId) {
        zoomLevel = 1.4; // zoom in slightly
        const coord = pinCoords[pinId];
        if (coord) {
            panX = coord.x;
            panY = coord.y;
        } else {
            panX = 0;
            panY = 0;
        }
        updateMapTransform();
    }

    // Zoom handlers
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            if (zoomLevel < maxZoom) {
                zoomLevel = Math.min(maxZoom, zoomLevel + zoomStep);
                updateMapTransform();
            }
        });
    }
    
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            if (zoomLevel > minZoom) {
                zoomLevel = Math.max(minZoom, zoomLevel - zoomStep);
                if (zoomLevel === 1.0) {
                    panX = 0;
                    panY = 0;
                }
                updateMapTransform();
            }
        });
    }
    
    const recenterAction = () => {
        resetMap();
        highlightStore('colaba');
    };
    
    if (recenterBtn) recenterBtn.addEventListener('click', recenterAction);
    if (recenterBtnMobile) recenterBtnMobile.addEventListener('click', recenterAction);

    // Apply filters and search queries
    function applyFilters() {
        const query = currentSearchQuery.toLowerCase().trim();
        
        storeCards.forEach(card => {
            const id = card.getAttribute('data-id');
            const type = card.getAttribute('data-type');
            const title = card.querySelector('h3').textContent.toLowerCase();
            const address = card.querySelector('p').textContent.toLowerCase();
            
            const matchesType = (currentFilter === 'all' || type === currentFilter);
            const matchesSearch = (title.includes(query) || address.includes(query));
            
            const correspondingPin = document.getElementById(`pin-${id}`);
            
            if (matchesType && matchesSearch) {
                card.classList.remove('hidden');
                if (correspondingPin) correspondingPin.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
                if (correspondingPin) correspondingPin.classList.add('hidden');
            }
        });
    }

    // Filter type buttons click
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.getAttribute('data-filter');
            
            // Toggle active classes
            filterBtns.forEach(b => {
                b.classList.remove('active-store-filter', 'border-primary', 'bg-primary-container/20', 'text-primary');
                b.classList.add('border-surface-variant', 'bg-surface', 'text-on-surface-variant');
            });
            btn.classList.add('active-store-filter', 'border-primary', 'bg-primary-container/20', 'text-primary');
            btn.classList.remove('border-surface-variant', 'bg-surface', 'text-on-surface-variant');
            
            applyFilters();
        });
    });

    // Search input handler
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            applyFilters();
        });
    }

    // Locate me simulated feedback
    if (locateMeBtn) {
        locateMeBtn.addEventListener('click', () => {
            searchInput.value = 'Causeway Road, Colaba';
            currentSearchQuery = searchInput.value;
            currentFilter = 'all';
            
            // Reset filter buttons
            filterBtns.forEach((b, idx) => {
                if (idx === 0) {
                    b.classList.add('active-store-filter', 'border-primary', 'bg-primary-container/20', 'text-primary');
                    b.classList.remove('border-surface-variant', 'bg-surface', 'text-on-surface-variant');
                } else {
                    b.classList.remove('active-store-filter', 'border-primary', 'bg-primary-container/20', 'text-primary');
                    b.classList.add('border-surface-variant', 'bg-surface', 'text-on-surface-variant');
                }
            });
            
            applyFilters();
            highlightStore('colaba');
            focusOnPin('colaba');
        });
    }

    // Highlight card & pin
    function highlightStore(storeId) {
        // Highlight card
        storeCards.forEach(card => {
            const id = card.getAttribute('data-id');
            if (id === storeId) {
                card.classList.remove('bg-surface', 'border-surface-variant', 'hover:border-primary/50', 'hover:shadow-md');
                card.classList.add('border-2', 'border-primary', 'shadow-[0_4px_20px_rgba(137,76,92,0.1)]', 'glass-panel');
            } else {
                card.classList.add('bg-surface', 'border-surface-variant', 'hover:border-primary/50', 'hover:shadow-md');
                card.classList.remove('border-2', 'border-primary', 'shadow-[0_4px_20px_rgba(137,76,92,0.1)]', 'glass-panel');
            }
        });

        // Highlight pin
        mapPins.forEach(pin => {
            const id = pin.getAttribute('data-id');
            const ripple = pin.querySelector('.ripple-effect');
            const marker = pin.querySelector('.marker-container');
            const tooltip = pin.querySelector('.tooltip-container');
            
            if (id === storeId) {
                pin.classList.add('z-20');
                pin.classList.remove('z-10');
                if (ripple) ripple.classList.remove('hidden');
                if (marker) {
                    marker.classList.add('bg-primary', 'text-on-primary', 'scale-110');
                    marker.classList.remove('bg-surface', 'text-secondary', 'border-secondary/50');
                }
                if (tooltip) {
                    tooltip.classList.add('opacity-100');
                    tooltip.classList.remove('opacity-0');
                }
            } else {
                pin.classList.remove('z-20');
                pin.classList.add('z-10');
                if (ripple) ripple.classList.add('hidden');
                if (marker) {
                    marker.classList.remove('bg-primary', 'text-on-primary', 'scale-110');
                    marker.classList.add('bg-surface', 'text-secondary', 'border-secondary/50');
                }
                if (tooltip) {
                    tooltip.classList.remove('opacity-100');
                    tooltip.classList.add('opacity-0');
                }
            }
        });
    }

    // Card click event
    storeCards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            highlightStore(id);
            focusOnPin(id);
        });
    });

    // Pin click event
    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const id = pin.getAttribute('data-id');
            highlightStore(id);
            focusOnPin(id);
            
            // Find corresponding card and scroll to it
            const targetCard = document.querySelector(`.store-card[data-id="${id}"]`);
            if (targetCard) {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });
}

/**
 * Sound Effects Manager (Web Audio API)
 */
const SoundEffects = {
    ctx: null,
    isMuted: localStorage.getItem('siteMuted') === 'true',
    swirlNodes: null,
    scrollStopTimeout: null,
    noiseBuffer: null,
    nextBubbleTime: 0,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        if (!this.noiseBuffer && this.ctx) {
            const bufferSize = this.ctx.sampleRate * 2; // 2 seconds of noise
            this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const channelData = this.noiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                channelData[i] = Math.random() * 2 - 1;
            }
        }
    },

    toggleMute() {
        this.isMuted = !this.isMuted;
        localStorage.setItem('siteMuted', this.isMuted);
        this.updateMuteButtonUI();
        if (this.isMuted) {
            this.stopScrollSwirl();
        } else {
            this.playClick();
        }
    },

    updateMuteButtonUI() {
        const btn = document.getElementById('mute-toggle');
        const icon = document.getElementById('mute-icon');
        if (btn && icon) {
            if (this.isMuted) {
                btn.classList.add('muted');
                icon.textContent = 'volume_off';
                btn.title = 'Unmute Sounds';
            } else {
                btn.classList.remove('muted');
                icon.textContent = 'volume_up';
                btn.title = 'Mute Sounds';
            }
        }
    },

    initSwirl() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx || this.swirlNodes) return;

        // Create white noise source node
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = this.noiseBuffer;
        noiseNode.loop = true;

        // Create resonant bandpass filter
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(14, this.ctx.currentTime); // High Q for liquid resonance
        filter.frequency.setValueAtTime(300, this.ctx.currentTime);

        // Create gain node
        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);

        // Connect nodes
        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        // Start noise node
        noiseNode.start();

        this.swirlNodes = { noiseNode, filter, gainNode, lastTime: Date.now() };
        this.nextBubbleTime = 0;
    },

    playScrollSwirl(speed, direction, progress) {
        if (this.isMuted) {
            this.stopScrollSwirl();
            return;
        }

        this.initSwirl();
        if (!this.swirlNodes) return;

        const now = this.ctx.currentTime;
        const nodes = this.swirlNodes;

        // Map speed to volume (cap volume to keep it pleasant but clearly audible)
        const targetGain = Math.min(0.65, speed * 0.45);
        
        // Pitch rises as user scrolls (representing liquid filling up the bottle)
        const targetFreq = 300 + (progress * 800);

        // Subtly wobble the filter to sound like swirling/bubbly fluid
        const wobble = Math.sin(Date.now() * 0.015) * 80;
        const filterFreq = targetFreq + wobble;

        // Smooth transition ramps to avoid clicks/pop sounds
        nodes.gainNode.gain.setTargetAtTime(targetGain, now, 0.04);
        nodes.filter.frequency.setTargetAtTime(filterFreq, now, 0.04);

        nodes.lastTime = Date.now();

        // Trigger organic bubble pops proportional to scroll speed
        if (now > this.nextBubbleTime && speed > 0.05) {
            this.playSingleBubblePop(progress);
            // Speed up bubbles if user scrolls faster
            const bubbleInterval = (0.04 + Math.random() * 0.12) / Math.min(2.0, speed * 3);
            this.nextBubbleTime = now + bubbleInterval;
        }

        // Check if user has stopped scrolling to fade out the sound
        if (!this.scrollStopTimeout) {
            this.scrollStopTimeout = setInterval(() => {
                if (Date.now() - this.swirlNodes?.lastTime > 120) {
                    if (this.swirlNodes) {
                        this.swirlNodes.gainNode.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
                    }
                }
            }, 80);
        }
    },

    playSingleBubblePop(progress) {
        if (this.isMuted || !this.ctx) return;
        
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.type = 'sine';
        
        // Pitch sweeps upwards representing rising bubble. Higher baseline pitch as bottle fills up.
        const baseFreq = 500 + (progress * 600) + (Math.random() * 200 - 100);
        const endFreq = baseFreq * (1.4 + Math.random() * 0.3);
        
        const startTime = this.ctx.currentTime;
        const duration = 0.03 + Math.random() * 0.05; // 30ms to 80ms
        
        osc.frequency.setValueAtTime(baseFreq, startTime);
        osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
        
        // Quiet, subtle bubble click/pop volume
        const maxVolume = 0.08 + Math.random() * 0.07;
        gainNode.gain.setValueAtTime(maxVolume, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
    },

    stopScrollSwirl() {
        if (this.scrollStopTimeout) {
            clearInterval(this.scrollStopTimeout);
            this.scrollStopTimeout = null;
        }
        if (this.swirlNodes) {
            try {
                this.swirlNodes.noiseNode.stop();
            } catch (e) {}
            this.swirlNodes = null;
        }
    },

    playHover() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0.16, this.ctx.currentTime); // Louder tick
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
    },

    playClick() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(500, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.08);

        gain.gain.setValueAtTime(0.38, this.ctx.currentTime); // Louder click
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
    },

    playSuccess() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        const playNote = (freq, startTime, duration) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, startTime);

            gain.gain.setValueAtTime(0.50, startTime); // Louder chime
            gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

            osc.start(startTime);
            osc.stop(startTime + duration);
        };

        playNote(523.25, now, 0.1);      // C5
        playNote(659.25, now + 0.06, 0.1); // E5
        playNote(783.99, now + 0.12, 0.15); // G5
        playNote(1046.50, now + 0.18, 0.25); // C6
    },

    playPop() {
        if (this.isMuted) return;
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(450, this.ctx.currentTime + 0.12);

        gain.gain.setValueAtTime(0.48, this.ctx.currentTime); // Louder pop
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.12);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.12);
    }
};

/**
 * Binds sound effects to general DOM elements
 */
function initSoundEffects() {
    SoundEffects.updateMuteButtonUI();

    const activationPrompt = document.getElementById('sound-activation-prompt');

    // If already muted by previous visit, remove prompt immediately
    if (SoundEffects.isMuted && activationPrompt) {
        activationPrompt.remove();
    }

    const muteBtn = document.getElementById('mute-toggle');
    if (muteBtn) {
        muteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            SoundEffects.toggleMute();
            
            // Clicking mute button should also dismiss the activation prompt
            if (activationPrompt) {
                activationPrompt.classList.add('opacity-0', 'pointer-events-none');
                setTimeout(() => activationPrompt.remove(), 500);
            }
        });
    }

    // Dismiss sound activation prompt on first click anywhere (using capture phase)
    document.addEventListener('click', () => {
        SoundEffects.init();
        if (activationPrompt) {
            activationPrompt.classList.add('opacity-0', 'pointer-events-none');
            setTimeout(() => activationPrompt.remove(), 500);
        }
    }, { once: true, capture: true });

    // Hover sound logic (does not play if AudioContext is suspended)
    const interactiveSelectors = 'button, a, .tab-btn, .store-filter-btn, .store-card, .map-pin';
    document.body.addEventListener('mouseover', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (target && target !== muteBtn) {
            if (!target.dataset.hovered) {
                target.dataset.hovered = 'true';
                SoundEffects.playHover();
                target.addEventListener('mouseleave', () => {
                    delete target.dataset.hovered;
                }, { once: true });
            }
        }
    });

    // Interaction click sounds
    document.body.addEventListener('click', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (!target || target === muteBtn) return;

        const text = target.textContent.toLowerCase();
        const hasAddText = text.includes('add') || text.includes('shop') || text.includes('buy');
        const isFav = target.querySelector('.material-symbols-outlined')?.textContent.includes('favorite');

        if (hasAddText) {
            SoundEffects.playSuccess();
        } else if (isFav || target.classList.contains('store-card') || target.classList.contains('map-pin')) {
            SoundEffects.playPop();
        } else {
            SoundEffects.playClick();
        }
    });
}

/**
 * Custom Premium Cursor spring dynamics and hover triggers
 */
function initCustomCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
        
        dot.style.opacity = '1';
        ring.style.opacity = '1';
    });

    function animateRing() {
        const distX = mouseX - ringX;
        const distY = mouseY - ringY;
        
        ringX += distX * 0.15;
        ringY += distY * 0.15;
        
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        
        requestAnimationFrame(animateRing);
    }
    animateRing();

    const interactiveSelectors = 'button, a, .tab-btn, .store-filter-btn, .store-card, .map-pin, select, input';
    
    document.body.addEventListener('mouseover', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (target) {
            dot.classList.add('cursor-hover');
            ring.classList.add('cursor-hover');
        }
    });

    document.body.addEventListener('mouseout', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (target) {
            dot.classList.remove('cursor-hover');
            ring.classList.remove('cursor-hover');
        }
    });

    window.addEventListener('mousedown', () => {
        ring.classList.add('cursor-click');
    });

    window.addEventListener('mouseup', () => {
        ring.classList.remove('cursor-click');
    });
}
