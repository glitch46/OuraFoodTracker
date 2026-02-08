/**
 * AstroFuel - Space-Themed Nutrition Tracker
 * Polish & Responsive JavaScript Module
 * 
 * Features:
 * - Loading states with skeleton screens
 * - Toast notification system
 * - Modal management with animations
 * - Macro ring animation control
 * - Data fetching with loading states
 * - Mobile touch optimizations
 */

class AstroFuelApp {
    constructor() {
        this.toastContainer = null;
        this.modals = new Map();
        this.loadingStates = new Map();
        this.init();
    }

    init() {
        this.createToastContainer();
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupTouchOptimizations();
    }

    // ============================================
    // TOAST NOTIFICATION SYSTEM
    // ============================================

    createToastContainer() {
        this.toastContainer = document.createElement('div');
        this.toastContainer.className = 'toast-container';
        document.body.appendChild(this.toastContainer);
    }

    /**
     * Show a space-themed toast notification
     * @param {Object} options - Toast configuration
     * @param {string} options.title - Toast title
     * @param {string} options.message - Toast message
     * @param {string} options.type - Toast type: 'info', 'success', 'warning', 'error'
     * @param {number} options.duration - Duration in ms (default: 5000)
     */
    showToast(options = {}) {
        const {
            title = 'Notification',
            message = '',
            type = 'info',
            duration = 5000
        } = options;

        const icons = {
            info: '🛸',
            success: '🚀',
            warning: '⚡',
            error: '☄️'
        };

        const titles = {
            info: 'TRANSMISSION RECEIVED',
            success: 'MISSION ACCOMPLISHED',
            warning: 'NAVIGATION ALERT',
            error: 'CRITICAL FAILURE'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">${icons[type]}</div>
            <div class="toast-content">
                <div class="toast-title">${titles[type]}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" aria-label="Close notification">✕</button>
        `;

        // Close button action
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => this.hideToast(toast));

        this.toastContainer.appendChild(toast);

        // Auto-dismiss
        if (duration > 0) {
            setTimeout(() => this.hideToast(toast), duration);
        }

        return toast;
    }

    hideToast(toast) {
        if (!toast || toast.classList.contains('hiding')) return;
        
        toast.classList.add('hiding');
        toast.addEventListener('animationend', () => {
            toast.remove();
        }, { once: true });
    }

    // Shorthand methods
    success(message, duration) {
        return this.showToast({ title: 'Success', message, type: 'success', duration });
    }

    error(message, duration) {
        return this.showToast({ title: 'Error', message, type: 'error', duration });
    }

    warning(message, duration) {
        return this.showToast({ title: 'Warning', message, type: 'warning', duration });
    }

    info(message, duration) {
        return this.showToast({ title: 'Info', message, type: 'info', duration });
    }

    // ============================================
    // LOADING STATES - Skeleton Screens
    // ============================================

    /**
     * Show skeleton loading state for an element
     * @param {HTMLElement} container - Container to show skeleton in
     * @param {string} type - Skeleton type: 'macro-cards', 'meal-cards', 'full'
     */
    showSkeleton(container, type = 'full') {
        const skeletonId = `skeleton-${Date.now()}`;
        const wrapper = document.createElement('div');
        wrapper.className = 'loading-container';
        wrapper.dataset.skeletonId = skeletonId;

        const skeletons = {
            'macro-cards': `
                <div class="macro-dashboard">
                    ${[1, 2, 3, 4].map(() => `
                        <div class="skeleton-macro-card">
                            <div class="skeleton skeleton-ring"></div>
                            <div class="skeleton skeleton-text"></div>
                            <div class="skeleton skeleton-text-sm"></div>
                        </div>
                    `).join('')}
                </div>
            `,
            'meal-cards': `
                <div class="meals-grid">
                    ${[1, 2, 3, 4].map(() => `
                        <div class="skeleton skeleton-meal-card"></div>
                    `).join('')}
                </div>
            `,
            'full': `
                <div class="macro-dashboard">
                    ${[1, 2, 3, 4].map(() => `
                        <div class="skeleton-macro-card">
                            <div class="skeleton skeleton-ring"></div>
                            <div class="skeleton skeleton-text"></div>
                            <div class="skeleton skeleton-text-sm"></div>
                        </div>
                    `).join('')}
                </div>
                <div class="skeleton skeleton-meal-card" style="margin-top: 32px; height: 300px;"></div>
            `
        };

        wrapper.innerHTML = skeletons[type] || skeletons.full;
        
        // Hide original content
        Array.from(container.children).forEach(child => {
            child.style.display = 'none';
        });
        
        container.appendChild(wrapper);
        this.loadingStates.set(skeletonId, wrapper);
        
        return skeletonId;
    }

    /**
     * Hide skeleton and restore content
     * @param {string} skeletonId - ID returned from showSkeleton
     * @param {HTMLElement} container - Container with skeleton
     */
    hideSkeleton(skeletonId, container) {
        const skeleton = this.loadingStates.get(skeletonId);
        if (skeleton) {
            skeleton.remove();
            this.loadingStates.delete(skeletonId);
        }
        
        // Restore original content with animation
        Array.from(container.children).forEach(child => {
            if (!child.classList.contains('loading-container')) {
                child.style.display = '';
                child.classList.add('fade-in');
            }
        });
    }

    /**
     * Wrap an async function with loading state
     * @param {Function} asyncFn - Async function to wrap
     * @param {HTMLElement} container - Container for skeleton
     * @param {string} skeletonType - Type of skeleton to show
     */
    async withLoading(asyncFn, container, skeletonType = 'full') {
        const skeletonId = this.showSkeleton(container, skeletonType);
        
        try {
            const result = await asyncFn();
            // Small delay for visual smoothness
            await new Promise(r => setTimeout(r, 300));
            return result;
        } finally {
            this.hideSkeleton(skeletonId, container);
        }
    }

    // ============================================
    // MODAL MANAGEMENT
    // ============================================

    /**
     * Create and show a modal
     * @param {Object} options - Modal options
     * @param {string} options.title - Modal title
     * @param {string|HTMLElement} options.content - Modal content
     * @param {Function} options.onClose - Callback when closed
     * @param {boolean} options.closeOnBackdrop - Close when clicking backdrop
     */
    createModal(options = {}) {
        const {
            title = 'Modal',
            content = '',
            onClose = null,
            closeOnBackdrop = true
        } = options;

        const modalId = `modal-${Date.now()}`;
        
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.dataset.modalId = modalId;
        
        const contentHtml = typeof content === 'string' ? content : '';
        
        overlay.innerHTML = `
            <div class="modal-content" role="dialog" aria-modal="true">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" aria-label="Close modal">✕</button>
                </div>
                <div class="modal-body">
                    ${contentHtml}
                </div>
            </div>
        `;

        // Append element content if provided
        if (content instanceof HTMLElement) {
            const body = overlay.querySelector('.modal-body');
            body.innerHTML = '';
            body.appendChild(content);
        }

        // Close handlers
        const closeModal = () => {
            overlay.classList.add('closing');
            document.body.classList.remove('no-scroll');
            
            overlay.addEventListener('animationend', () => {
                overlay.remove();
                this.modals.delete(modalId);
                if (onClose) onClose();
            }, { once: true });
        };

        overlay.querySelector('.modal-close').addEventListener('click', closeModal);
        
        if (closeOnBackdrop) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeModal();
            });
        }

        // Close on Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        document.body.appendChild(overlay);
        document.body.classList.add('no-scroll');
        
        this.modals.set(modalId, { overlay, close: closeModal });
        
        return {
            id: modalId,
            close: closeModal,
            element: overlay
        };
    }

    /**
     * Create a meal entry modal
     * @param {string} mealType - Type of meal (Breakfast, Lunch, etc.)
     */
    createMealModal(mealType = 'Meal') {
        const content = `
            <form class="meal-form" style="display: flex; flex-direction: column; gap: 16px;">
                <div class="form-group">
                    <label style="display: block; font-size: 13px; color: var(--star-dim); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 1px;">Meal Name</label>
                    <input type="text" placeholder="Enter meal name..." style="width: 100%; padding: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(0,212,255,0.2); border-radius: 12px; color: var(--star-white); font-size: 15px; outline: none; transition: all 0.3s; min-height: 44px;">
                </div>
                <div class="form-group" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                    <div>
                        <label style="display: block; font-size: 13px; color: var(--star-dim); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 1px;">Calories</label>
                        <input type="number" placeholder="0" style="width: 100%; padding: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(0,212,255,0.2); border-radius: 12px; color: var(--star-white); font-size: 15px; outline: none; min-height: 44px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 13px; color: var(--star-dim); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 1px;">Protein (g)</label>
                        <input type="number" placeholder="0" style="width: 100%; padding: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(0,212,255,0.2); border-radius: 12px; color: var(--star-white); font-size: 15px; outline: none; min-height: 44px;">
                    </div>
                </div>
                <button type="submit" class="submit-btn" style="width: 100%; padding: 16px; background: linear-gradient(135deg, var(--aurora-cyan), var(--aurora-pink)); border: none; border-radius: 12px; color: var(--deep-space); font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s; min-height: 44px; margin-top: 8px;">
                    LOG ENTRY
                </button>
            </form>
        `;

        const modal = this.createModal({
            title: `ADD ${mealType.toUpperCase()}`,
            content,
            closeOnBackdrop: true
        });

        // Form submission
        const form = modal.element.querySelector('.meal-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.success(`${mealType} logged successfully!`);
            modal.close();
        });

        return modal;
    }

    // ============================================
    // MACRO RING ANIMATIONS
    // ============================================

    /**
     * Animate a macro ring to a specific percentage
     * @param {HTMLElement} ring - The orbital-progress element
     * @param {number} percentage - Percentage to animate to (0-100)
     * @param {number} duration - Animation duration in ms
     */
    animateMacroRing(ring, percentage, duration = 1500) {
        const circumference = 2 * Math.PI * 66; // r = 66
        const offset = circumference - (percentage / 100) * circumference;
        
        ring.style.setProperty('--ring-circumference', circumference);
        ring.style.setProperty('--target-offset', offset);
        
        // Reset animation
        ring.style.animation = 'none';
        ring.offsetHeight; // Trigger reflow
        ring.style.animation = `ring-progress ${duration}ms var(--ease-out-expo) forwards, pulse-glow-intense 2s ease-in-out ${duration}ms infinite`;
        
        // Add completion class if 100%
        const card = ring.closest('.macro-card');
        if (percentage >= 100) {
            setTimeout(() => card.classList.add('complete'), duration);
        } else {
            card.classList.remove('complete');
        }
    }

    /**
     * Update all macro rings with data
     * @param {Object} data - Macro data with percentages
     */
    updateMacroRings(data = {}) {
        const defaults = {
            calories: 78,
            protein: 90,
            carbs: 60,
            fat: 46
        };
        
        const values = { ...defaults, ...data };
        
        Object.entries(values).forEach(([type, percentage]) => {
            const card = document.querySelector(`.macro-card.${type}`);
            if (card) {
                const ring = card.querySelector('.orbital-progress');
                if (ring) {
                    this.animateMacroRing(ring, percentage);
                }
            }
        });
    }

    // ============================================
    // DATA FETCHING WITH LOADING
    // ============================================

    /**
     * Simulate fetching nutrition data with loading state
     */
    async fetchNutritionData() {
        const container = document.querySelector('.container');
        
        return this.withLoading(async () => {
            // Simulate API call
            await new Promise(r => setTimeout(r, 1500));
            
            // Mock data
            const data = {
                calories: { current: 1247, target: 1600, percentage: 78 },
                protein: { current: 135, target: 150, percentage: 90 },
                carbs: { current: 90, target: 150, percentage: 60 },
                fat: { current: 32, target: 70, percentage: 46 }
            };
            
            return data;
        }, container, 'full');
    }

    /**
     * Load and display nutrition data
     */
    async loadData() {
        try {
            const data = await this.fetchNutritionData();
            
            // Update rings
            this.updateMacroRings({
                calories: data.calories.percentage,
                protein: data.protein.percentage,
                carbs: data.carbs.percentage,
                fat: data.fat.percentage
            });
            
            this.success('Telemetry synced successfully');
            return data;
        } catch (err) {
            this.error('Failed to sync telemetry data');
            console.error('Data loading error:', err);
            throw err;
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================

    setupEventListeners() {
        // Add meal buttons
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.createMealModal('Meal');
            });
        });

        // Meal cards
        document.querySelectorAll('.meal-card').forEach(card => {
            card.addEventListener('click', () => {
                const mealType = card.querySelector('.meal-type')?.textContent || 'Meal';
                this.createMealModal(mealType);
            });
        });

        // Window resize - recalculate animations
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });

        // Visibility change - pause/resume animations
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('animations-paused');
            } else {
                document.body.classList.remove('animations-paused');
            }
        });
    }

    handleResize() {
        // Re-animate rings on significant resize
        const isMobile = window.innerWidth <= 768;
        document.body.classList.toggle('mobile-view', isMobile);
    }

    // ============================================
    // ANIMATIONS
    // ============================================

    initializeAnimations() {
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.meal-card, .macro-card').forEach(el => {
            observer.observe(el);
        });
    }

    // ============================================
    // MOBILE TOUCH OPTIMIZATIONS
    // ============================================

    setupTouchOptimizations() {
        // Disable hover effects on touch devices
        const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
        
        if (isTouchDevice) {
            document.body.classList.add('touch-device');
            
            // Add touch feedback
            document.querySelectorAll('.meal-card, .macro-card, button').forEach(el => {
                el.addEventListener('touchstart', () => {
                    el.classList.add('touch-active');
                }, { passive: true });
                
                el.addEventListener('touchend', () => {
                    el.classList.remove('touch-active');
                }, { passive: true });
            });
        }

        // Prevent double-tap zoom on buttons
        document.querySelectorAll('button, .meal-card').forEach(el => {
            el.addEventListener('touchend', (e) => {
                e.preventDefault();
                el.click();
            }, { passive: false });
        });
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format number with commas
 */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Debounce function
 */
function debounce(fn, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), delay);
    };
}

/**
 * Throttle function
 */
function throttle(fn, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// INITIALIZATION
// ============================================

// Create global instance when DOM is ready
let astroFuel;

document.addEventListener('DOMContentLoaded', () => {
    astroFuel = new AstroFuelApp();
    
    // Expose to window for debugging
    window.astroFuel = astroFuel;
    
    // Load initial data
    astroFuel.loadData();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AstroFuelApp, formatNumber, debounce, throttle };
}
