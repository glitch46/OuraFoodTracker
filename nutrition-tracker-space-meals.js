/**
 * Space-Themed Nutrition Tracker - Meal Logging Module
 * 
 * Features:
 * - Add meals via modal with glassmorphism styling
 * - Quick add buttons on each meal card
 * - Delete meals with confirmation
 * - Loading states and error handling
 * - Auto-refresh macro rings after changes
 */

const MealLogger = {
    // Configuration
    API_BASE: "http://192.168.1.253:3001/api/v1",
    currentMealType: '',
    currentDate: new Date(),
    isLoading: false,
    
    // Initialize the module
    init(apiBase = null, currentDateObj = null) {
        if (apiBase) this.API_BASE = apiBase;
        if (currentDateObj) this.currentDate = currentDateObj;
        
        this.injectModal();
        this.attachEventListeners();
        console.log('🚀 Space Meal Logger initialized');
    },
    
    // Inject the add meal modal into the DOM
    injectModal() {
        const modalHTML = `
            <div class="meal-modal-overlay" id="mealModal">
                <div class="meal-modal">
                    <div class="meal-modal-header">
                        <div class="meal-modal-title" id="mealModalTitle">Add Food</div>
                        <button class="meal-modal-close" onclick="MealLogger.closeModal()">&times;</button>
                    </div>
                    
                    <div class="meal-modal-body">
                        <div class="meal-form-group">
                            <label class="meal-form-label">Meal Type</label>
                            <select class="meal-form-input" id="mealTypeSelect">
                                <option value="breakfast">🌅 Breakfast</option>
                                <option value="lunch">☀️ Lunch</option>
                                <option value="dinner">🌙 Dinner</option>
                                <option value="snack">⭐ Snacks</option>
                            </select>
                        </div>
                        
                        <div class="meal-form-group">
                            <label class="meal-form-label">Food Name</label>
                            <input type="text" class="meal-form-input" id="mealFoodName" placeholder="e.g., Grilled Chicken Breast">
                        </div>
                        
                        <div class="meal-macro-grid">
                            <div class="meal-form-group">
                                <label class="meal-form-label">Calories</label>
                                <input type="number" class="meal-form-input" id="mealCalories" placeholder="0" min="0">
                            </div>
                            
                            <div class="meal-form-group">
                                <label class="meal-form-label">Protein (g)</label>
                                <input type="number" class="meal-form-input" id="mealProtein" placeholder="0" min="0" step="0.1">
                            </div>
                            
                            <div class="meal-form-group">
                                <label class="meal-form-label">Carbs (g)</label>
                                <input type="number" class="meal-form-input" id="mealCarbs" placeholder="0" min="0" step="0.1">
                            </div>
                            
                            <div class="meal-form-group">
                                <label class="meal-form-label">Fat (g)</label>
                                <input type="number" class="meal-form-input" id="mealFat" placeholder="0" min="0" step="0.1">
                            </div>
                        </div>
                        
                        <div class="meal-loading-state" id="mealLoadingState" style="display: none;">
                            <div class="meal-spinner"></div>
                            <span>Adding to your cosmic journal...</span>
                        </div>
                        
                        <div class="meal-error-state" id="mealErrorState" style="display: none;"></div>
                    </div>
                    
                    <div class="meal-modal-footer">
                        <button class="meal-btn meal-btn-secondary" onclick="MealLogger.closeModal()">Cancel</button>
                        <button class="meal-btn meal-btn-primary" onclick="MealLogger.submitMeal()" id="mealSubmitBtn">
                            <span class="meal-btn-icon">✨</span>
                            Add Food
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.injectStyles();
    },
    
    // Inject custom styles for the modal
    injectStyles() {
        const styles = `
            <style id="meal-logger-styles">
                .meal-modal-overlay {
                    display: none;
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.85);
                    backdrop-filter: blur(10px);
                    z-index: 10000;
                    justify-content: center;
                    align-items: center;
                    animation: mealFadeIn 0.3s ease;
                }
                
                .meal-modal-overlay.active {
                    display: flex;
                }
                
                @keyframes mealFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes mealSlideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .meal-modal {
                    background: linear-gradient(135deg, rgba(26, 26, 46, 0.95) 0%, rgba(10, 10, 10, 0.98) 100%);
                    border: 1px solid rgba(102, 126, 234, 0.3);
                    border-radius: 20px;
                    width: 90%;
                    max-width: 550px;
                    box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3), 0 0 100px rgba(118, 75, 162, 0.2);
                    backdrop-filter: blur(20px);
                    animation: mealSlideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                
                .meal-modal-header {
                    padding: 25px 30px;
                    border-bottom: 1px solid rgba(102, 126, 234, 0.2);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .meal-modal-title {
                    font-size: 1.5em;
                    font-weight: 700;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                
                .meal-modal-close {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: #a0a0a0;
                    width: 36px;
                    height: 36px;
                    border-radius: 8px;
                    font-size: 24px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    line-height: 1;
                }
                
                .meal-modal-close:hover {
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                    transform: rotate(90deg);
                }
                
                .meal-modal-body {
                    padding: 30px;
                }
                
                .meal-form-group {
                    margin-bottom: 20px;
                }
                
                .meal-form-label {
                    display: block;
                    font-size: 0.9em;
                    font-weight: 600;
                    color: #a0a0a0;
                    margin-bottom: 8px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                
                .meal-form-input, .meal-form-select {
                    width: 100%;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(102, 126, 234, 0.2);
                    color: #fff;
                    padding: 14px 16px;
                    border-radius: 10px;
                    font-size: 1em;
                    transition: all 0.3s ease;
                    font-family: inherit;
                }
                
                .meal-form-input:focus, .meal-form-select:focus {
                    outline: none;
                    border-color: #667eea;
                    background: rgba(102, 126, 234, 0.1);
                    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
                }
                
                .meal-form-input::placeholder {
                    color: #666;
                }
                
                .meal-macro-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                }
                
                .meal-modal-footer {
                    padding: 20px 30px;
                    border-top: 1px solid rgba(102, 126, 234, 0.2);
                    display: flex;
                    gap: 12px;
                }
                
                .meal-btn {
                    flex: 1;
                    padding: 14px 24px;
                    border-radius: 10px;
                    border: none;
                    cursor: pointer;
                    font-size: 1em;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                }
                
                .meal-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                
                .meal-btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                }
                
                .meal-btn-primary:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
                }
                
                .meal-btn-secondary {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: #a0a0a0;
                }
                
                .meal-btn-secondary:hover:not(:disabled) {
                    background: rgba(255, 255, 255, 0.1);
                    color: #fff;
                }
                
                .meal-loading-state {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 15px;
                    background: rgba(102, 126, 234, 0.1);
                    border: 1px solid rgba(102, 126, 234, 0.2);
                    border-radius: 10px;
                    margin-top: 20px;
                    color: #667eea;
                    font-weight: 500;
                }
                
                .meal-spinner {
                    width: 20px;
                    height: 20px;
                    border: 3px solid rgba(102, 126, 234, 0.3);
                    border-top-color: #667eea;
                    border-radius: 50%;
                    animation: mealSpin 0.8s linear infinite;
                }
                
                @keyframes mealSpin {
                    to { transform: rotate(360deg); }
                }
                
                .meal-error-state {
                    padding: 15px;
                    background: rgba(255, 82, 82, 0.1);
                    border: 1px solid rgba(255, 82, 82, 0.3);
                    border-radius: 10px;
                    margin-top: 20px;
                    color: #ff5252;
                    font-weight: 500;
                }
                
                /* Quick add button styling */
                .meal-quick-add-btn {
                    background: rgba(102, 126, 234, 0.15);
                    border: 1px solid rgba(102, 126, 234, 0.3);
                    color: #667eea;
                    padding: 8px 16px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 0.9em;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                }
                
                .meal-quick-add-btn:hover {
                    background: rgba(102, 126, 234, 0.25);
                    border-color: #667eea;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
                }
                
                /* Delete button styling */
                .meal-delete-btn {
                    background: rgba(255, 82, 82, 0.1);
                    border: 1px solid rgba(255, 82, 82, 0.2);
                    color: #ff5252;
                    width: 28px;
                    height: 28px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: 700;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                }
                
                .meal-item:hover .meal-delete-btn {
                    opacity: 1;
                }
                
                .meal-delete-btn:hover {
                    background: rgba(255, 82, 82, 0.2);
                    border-color: #ff5252;
                    transform: scale(1.1) rotate(90deg);
                }
                
                /* Enhanced meal item styling */
                .meal-item {
                    position: relative;
                    transition: all 0.3s ease;
                }
                
                .meal-item:hover {
                    background: rgba(255, 255, 255, 0.05);
                    transform: translateX(5px);
                }
                
                .meal-item-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .meal-item-actions {
                    display: flex;
                    gap: 8px;
                    align-items: center;
                }
            </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', styles);
    },
    
    // Attach event listeners
    attachEventListeners() {
        // Close modal on outside click
        const modal = document.getElementById('mealModal');
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) this.closeModal();
        });
        
        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal?.classList.contains('active')) {
                this.closeModal();
            }
            
            // Submit on Enter (if focused in modal)
            if (e.key === 'Enter' && modal?.classList.contains('active')) {
                const activeElement = document.activeElement;
                if (activeElement?.tagName !== 'BUTTON') {
                    e.preventDefault();
                    this.submitMeal();
                }
            }
        });
    },
    
    // Open modal with optional pre-selected meal type
    openModal(mealType = 'snack') {
        this.currentMealType = mealType;
        
        const modal = document.getElementById('mealModal');
        const titleMap = {
            breakfast: '🌅 Add Breakfast',
            lunch: '☀️ Add Lunch',
            dinner: '🌙 Add Dinner',
            snack: '⭐ Add Snack'
        };
        
        document.getElementById('mealModalTitle').textContent = titleMap[mealType] || 'Add Food';
        document.getElementById('mealTypeSelect').value = mealType;
        
        // Clear previous inputs
        document.getElementById('mealFoodName').value = '';
        document.getElementById('mealCalories').value = '';
        document.getElementById('mealProtein').value = '';
        document.getElementById('mealCarbs').value = '';
        document.getElementById('mealFat').value = '';
        
        // Hide error/loading states
        document.getElementById('mealLoadingState').style.display = 'none';
        document.getElementById('mealErrorState').style.display = 'none';
        
        modal.classList.add('active');
        
        // Focus on food name input
        setTimeout(() => {
            document.getElementById('mealFoodName').focus();
        }, 100);
    },
    
    // Close modal
    closeModal() {
        const modal = document.getElementById('mealModal');
        modal.classList.remove('active');
        this.currentMealType = '';
    },
    
    // Show error message
    showError(message) {
        const errorState = document.getElementById('mealErrorState');
        errorState.textContent = message;
        errorState.style.display = 'block';
        
        setTimeout(() => {
            errorState.style.display = 'none';
        }, 5000);
    },
    
    // Show/hide loading state
    setLoading(isLoading) {
        this.isLoading = isLoading;
        const loadingState = document.getElementById('mealLoadingState');
        const submitBtn = document.getElementById('mealSubmitBtn');
        
        loadingState.style.display = isLoading ? 'flex' : 'none';
        submitBtn.disabled = isLoading;
        
        if (isLoading) {
            document.getElementById('mealErrorState').style.display = 'none';
        }
    },
    
    // Submit meal to API
    async submitMeal() {
        if (this.isLoading) return;
        
        // Get form values
        const mealType = document.getElementById('mealTypeSelect').value;
        const foodName = document.getElementById('mealFoodName').value.trim();
        const calories = parseFloat(document.getElementById('mealCalories').value) || 0;
        const protein = parseFloat(document.getElementById('mealProtein').value) || 0;
        const carbs = parseFloat(document.getElementById('mealCarbs').value) || 0;
        const fat = parseFloat(document.getElementById('mealFat').value) || 0;
        
        // Validate
        if (!foodName) {
            this.showError('🚨 Please enter a food name');
            document.getElementById('mealFoodName').focus();
            return;
        }
        
        if (calories === 0 && protein === 0 && carbs === 0 && fat === 0) {
            this.showError('🚨 Please enter at least one macro value');
            return;
        }
        
        // Show loading state
        this.setLoading(true);
        
        try {
            const dateStr = this.formatDate(this.currentDate);
            const response = await fetch(`${this.API_BASE}/entries/${dateStr}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    meal_type: mealType,
                    food_name: foodName,
                    calories: calories,
                    protein: protein,
                    carbs: carbs,
                    fat: fat
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `Server error: ${response.status}`);
            }
            
            const result = await response.json();
            console.log('✅ Meal added successfully:', result);
            
            // Close modal
            this.closeModal();
            
            // Trigger refresh callback if provided
            if (this.onMealAdded) {
                await this.onMealAdded();
            }
            
        } catch (error) {
            console.error('❌ Error adding meal:', error);
            this.showError(`Failed to add meal: ${error.message}`);
        } finally {
            this.setLoading(false);
        }
    },
    
    // Delete meal entry
    async deleteMeal(entryId, foodName = 'this item') {
        if (!confirm(`🗑️ Delete "${foodName}"?\n\nThis action cannot be undone.`)) {
            return;
        }
        
        try {
            const response = await fetch(`${this.API_BASE}/entries/${entryId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            console.log('✅ Meal deleted successfully');
            
            // Trigger refresh callback if provided
            if (this.onMealDeleted) {
                await this.onMealDeleted();
            }
            
        } catch (error) {
            console.error('❌ Error deleting meal:', error);
            alert(`Failed to delete meal: ${error.message}`);
        }
    },
    
    // Add quick add button to meal section
    addQuickAddButton(mealSectionId, mealType) {
        const header = document.querySelector(`#${mealSectionId} .meal-header`) || 
                      document.querySelector(`.meal-section:has(#${mealSectionId}) .meal-header`);
        
        if (!header) {
            console.warn(`Meal header not found for ${mealSectionId}`);
            return;
        }
        
        // Check if button already exists
        if (header.querySelector('.meal-quick-add-btn')) return;
        
        const button = document.createElement('button');
        button.className = 'meal-quick-add-btn';
        button.innerHTML = '<span>✨</span> Quick Add';
        button.onclick = () => this.openModal(mealType);
        
        header.appendChild(button);
    },
    
    // Add delete buttons to existing meal items
    addDeleteButtons(mealSectionId) {
        const itemsContainer = document.getElementById(mealSectionId);
        if (!itemsContainer) return;
        
        const items = itemsContainer.querySelectorAll('.meal-item');
        
        items.forEach(item => {
            // Skip if delete button already exists
            if (item.querySelector('.meal-delete-btn')) return;
            
            const entryId = item.dataset.entryId;
            const foodName = item.querySelector('.meal-item-name')?.textContent || 'this item';
            
            if (!entryId) return;
            
            // Wrap content for better layout
            if (!item.querySelector('.meal-item-content')) {
                const content = document.createElement('div');
                content.className = 'meal-item-content';
                content.innerHTML = item.innerHTML;
                item.innerHTML = '';
                item.appendChild(content);
            }
            
            // Add actions container
            let actionsContainer = item.querySelector('.meal-item-actions');
            if (!actionsContainer) {
                actionsContainer = document.createElement('div');
                actionsContainer.className = 'meal-item-actions';
                item.querySelector('.meal-item-content').appendChild(actionsContainer);
            }
            
            // Create delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'meal-delete-btn';
            deleteBtn.innerHTML = '×';
            deleteBtn.title = 'Delete item';
            deleteBtn.onclick = (e) => {
                e.stopPropagation();
                this.deleteMeal(entryId, foodName);
            };
            
            actionsContainer.appendChild(deleteBtn);
        });
    },
    
    // Setup all meal sections
    setupMealSections() {
        const sections = [
            { id: 'breakfast-items', type: 'breakfast' },
            { id: 'lunch-items', type: 'lunch' },
            { id: 'dinner-items', type: 'dinner' },
            { id: 'snacks-items', type: 'snack' }
        ];
        
        sections.forEach(section => {
            this.addQuickAddButton(section.id, section.type);
            this.addDeleteButtons(section.id);
        });
    },
    
    // Utility: Format date to YYYY-MM-DD
    formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
    
    // Set callback for when meal is added
    onMealAdded: null,
    
    // Set callback for when meal is deleted
    onMealDeleted: null
};

// Export for use in modules or global scope
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MealLogger;
} else {
    window.MealLogger = MealLogger;
}

console.log('🌌 Space Meal Logger module loaded');
