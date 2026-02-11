# Meal Logger Integration Guide 🚀

## Quick Start

Add this to your HTML file (right before the closing `</body>` tag):

```html
<!-- Import the meal logger module -->
<script src="nutrition-tracker-space-meals.js"></script>

<script>
    // Initialize the meal logger
    MealLogger.init(API_BASE, currentDate);
    
    // Set up callbacks for data refresh
    MealLogger.onMealAdded = async () => {
        await loadData(); // Your existing loadData() function
        await loadFoodHistory(); // Refresh quick-add history
    };
    
    MealLogger.onMealDeleted = async () => {
        await loadData();
    };
    
    // Setup meal sections (call after DOM is loaded or after data is loaded)
    MealLogger.setupMealSections();
</script>
```

## Features Included

### ✨ 1. Add Meal Modal
- **Space-themed glassmorphism design** matching your existing aesthetic
- **Aurora gradient accents** (purple/blue theme)
- **Smooth animations** (fade in, slide up)
- **Pre-selected meal type** when opened from quick-add buttons
- **Keyboard shortcuts**: Enter to submit, Escape to close
- **Auto-focus** on food name input

### ⚡ 2. Quick Add Buttons
Each meal section gets a "Quick Add" button that:
- Opens the modal with the meal type pre-selected
- Matches the space theme with hover effects
- Positioned next to the meal header

### 🗑️ 3. Delete Functionality
- **Delete button (×)** appears on hover for each meal item
- **Confirmation dialog** before deletion
- **Smooth animations** (rotate on hover, scale effect)
- Calls `DELETE /api/v1/entries/:id`

### ⏳ 4. Loading States
- **Cosmic loading spinner** with animation
- **Disabled submit button** during submission
- **"Adding to your cosmic journal..."** message

### ❌ 5. Error Handling
- **User-friendly error messages** with emojis
- **5-second auto-dismiss** for errors
- **Validation** for empty food names and zero macros

### 🔄 6. Auto-Refresh
After adding or deleting:
- **Macro rings update** automatically
- **Meal list refreshes** to show new data
- **Quick-add history updates** with new items

## API Endpoints Used

### POST `/api/v1/entries/:date`
Adds a new meal entry:
```javascript
{
    "meal_type": "breakfast" | "lunch" | "dinner" | "snack",
    "food_name": "Grilled Chicken",
    "calories": 200,
    "protein": 30,
    "carbs": 0,
    "fat": 5
}
```

### DELETE `/api/v1/entries/:id`
Deletes a meal entry by ID.

## Integration Steps

### Step 1: Update Your HTML Structure

Make sure your meal items have a `data-entry-id` attribute:

```html
<div class="meal-item" data-entry-id="${entry.id}">
    <div class="meal-item-name">${entry.food_name}</div>
    <div class="meal-item-macros">
        <span>${entry.calories} cal</span>
        <span>${entry.protein}g P</span>
        <span>${entry.carbs}g C</span>
        <span>${entry.fat}g F</span>
    </div>
</div>
```

### Step 2: Update Your `updateMealSection()` Function

```javascript
function updateMealSection(mealType, entries) {
    const container = document.getElementById(`${mealType}-items`);
    
    if (entries.length === 0) {
        container.innerHTML = '<div class="empty-meal">No items logged</div>';
        return;
    }

    container.innerHTML = entries.map(entry => `
        <div class="meal-item" data-entry-id="${entry.id}">
            <div class="meal-item-name">${entry.food_name || entry.description}</div>
            <div class="meal-item-macros">
                <span>${Math.round(entry.calories || 0)} cal</span>
                <span>${Math.round(entry.protein || 0)}g P</span>
                <span>${Math.round(entry.carbs || 0)}g C</span>
                <span>${Math.round(entry.fat || 0)}g F</span>
            </div>
        </div>
    `).join('');
    
    // Add delete buttons after rendering
    MealLogger.addDeleteButtons(`${mealType}-items`);
}
```

### Step 3: Update Your `loadData()` Function

Add the setup call at the end:

```javascript
async function loadData() {
    // ... your existing data loading code ...
    
    // Setup meal sections after data is loaded
    MealLogger.setupMealSections();
}
```

### Step 4: Remove Old Modal Code (Optional)

You can remove the old "Add Food Modal" HTML and related functions:
- `openAddFoodModal()`
- `closeAddFoodModal()`
- `submitFood()`
- Old modal HTML `<div class="modal-overlay" id="addFoodModal">...</div>`

Or keep them for backward compatibility!

## Usage Examples

### Open Modal Programmatically
```javascript
// Open with specific meal type
MealLogger.openModal('breakfast');
MealLogger.openModal('lunch');
MealLogger.openModal('dinner');
MealLogger.openModal('snack');
```

### Delete a Meal
```javascript
// Manual deletion (usually done via UI button)
await MealLogger.deleteMeal(entryId, 'Food Name');
```

### Update Current Date
```javascript
// When user navigates to different date
MealLogger.currentDate = new Date('2026-02-06');
```

### Custom Callbacks
```javascript
// Add custom logic after meal operations
MealLogger.onMealAdded = async () => {
    console.log('Meal added!');
    await loadData();
    await updateAnalytics();
    showNotification('✅ Meal logged successfully!');
};

MealLogger.onMealDeleted = async () => {
    console.log('Meal deleted!');
    await loadData();
};
```

## Styling Customization

All styles are injected automatically, but you can override them:

```css
/* Change primary color */
.meal-btn-primary {
    background: linear-gradient(135deg, #your-color-1, #your-color-2) !important;
}

/* Change modal background */
.meal-modal {
    background: linear-gradient(135deg, rgba(30, 30, 50, 0.95), rgba(15, 15, 15, 0.98)) !important;
}

/* Customize delete button */
.meal-delete-btn {
    background: rgba(255, 100, 100, 0.2) !important;
}
```

## Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers

## Troubleshooting

### Modal not appearing?
Check console for errors. Make sure `MealLogger.init()` was called.

### Delete buttons not showing?
- Ensure meal items have `data-entry-id="${entry.id}"` attribute
- Call `MealLogger.addDeleteButtons()` after rendering items
- Or use `MealLogger.setupMealSections()` to set up everything

### Data not refreshing?
Make sure you set the callbacks:
```javascript
MealLogger.onMealAdded = async () => await loadData();
MealLogger.onMealDeleted = async () => await loadData();
```

### API errors?
- Check that `API_BASE` URL is correct
- Ensure your API server is running
- Look at Network tab in DevTools for error responses

## Performance Notes

- Modal HTML is injected once on init
- Styles are injected once (< 10KB)
- Minimal JavaScript overhead
- No external dependencies

## Support

For issues or questions, check:
- Browser console for error messages
- Network tab for API request/response details
- Ensure API endpoints match your backend implementation

---

🌌 **Happy meal logging in the cosmos!** 🚀
