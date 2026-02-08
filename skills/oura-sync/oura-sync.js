const fs = require('fs');
const path = require('path');

// Oura API Configuration
const OURA_TOKEN = process.env.OURA_TOKEN;
const OURA_API_URL = 'https://api.ouraring.com/v2/usercollection';
const NUTRITION_API_URL = process.env.NUTRITION_API_URL || 'http://localhost:3001/api/v1';
const NUTRITION_TOKEN = process.env.NUTRITION_TOKEN || 'nutrition-secret-token';

// Helper: Make Oura API request
async function fetchOuraData(endpoint, date) {
    // Query 3-day window to handle timezone issues
    const targetDate = new Date(date);
    const startDate = new Date(targetDate);
    startDate.setDate(startDate.getDate() - 1);
    const endDate = new Date(targetDate);
    endDate.setDate(endDate.getDate() + 1);
    
    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];
    
    const url = `${OURA_API_URL}/${endpoint}?start_date=${startStr}&end_date=${endStr}`;
    const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${OURA_TOKEN}` }
    });
    
    if (!response.ok) {
        throw new Error(`Oura API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Filter for the exact date we want
    if (data.data) {
        data.data = data.data.filter(item => item.day === date);
    }
    
    return data;
}

// Helper: Save Oura scores to nutrition server
async function saveOuraScores(date, scores) {
    const url = `${NUTRITION_API_URL}/oura/${date}`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${NUTRITION_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            readiness_score: scores.readiness,
            sleep_score: scores.sleep,
            activity_score: scores.activity,
            steps: scores.steps
        })
    });
    
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Failed to save Oura scores: ${error}`);
    }
    
    return await response.json();
}

// Helper: Save Oura workouts to nutrition server
async function saveOuraWorkouts(date, workouts) {
    const url = `${NUTRITION_API_URL}/oura/${date}/workouts`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${NUTRITION_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ workouts })
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Failed to save Oura workouts: ${error}`);
    }
    return await response.json();
}

// Helper: Add entry to nutrition log
async function addToNutritionLog(date, name, calories, protein = 0, carbs = 0, fat = 0, mealType = 'snack') {
    const url = `${NUTRITION_API_URL}/entries/${date}`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${NUTRITION_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            meal_type: mealType,
            food_name: name,
            calories: Math.abs(calories),
            protein: protein,
            carbs: carbs,
            fat: fat
        })
    });
    
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Nutrition API error: ${error}`);
    }
    
    return await response.json();
}

// Main sync function
async function syncOuraToNutrition(date) {
    console.log(`🔄 Syncing Oura data for ${date}...`);
    
    const scores = {
        readiness: null,
        sleep: null,
        activity: null,
        steps: null,
        active_calories: null,
        total_calories: null
    };
    
    try {
        // Fetch all Oura data types
        console.log('📊 Fetching Oura data...');
        
        // Activity data
        const activityData = await fetchOuraData('daily_activity', date);
        if (activityData.data && activityData.data.length > 0) {
            const activity = activityData.data[0];
            scores.activity = activity.score || null;
            scores.steps = activity.steps || null;
            scores.active_calories = activity.active_calories || null;
            scores.total_calories = activity.total_calories || null;
            console.log(`✅ Activity: ${scores.activity}/100, Steps: ${scores.steps}`);
        }
        
        // Readiness data
        const readinessData = await fetchOuraData('daily_readiness', date);
        if (readinessData.data && readinessData.data.length > 0) {
            scores.readiness = readinessData.data[0].score || null;
            console.log(`✅ Readiness: ${scores.readiness}/100`);
        }
        
        // Sleep data
        const sleepData = await fetchOuraData('daily_sleep', date);
        if (sleepData.data && sleepData.data.length > 0) {
            scores.sleep = sleepData.data[0].score || null;
            console.log(`✅ Sleep: ${scores.sleep}/100`);
        }
        
        
        // Workouts data
        const workoutsData = await fetchOuraData('workout', date);
        if (workoutsData.data && workoutsData.data.length > 0) {
            const workouts = workoutsData.data.map(w => ({
                id: w.id || w.workout_id || w.activity_id,
                name: w.activity || w.type || w.title || 'Workout',
                start_time: w.start_datetime || w.start_time || null,
                end_time: w.end_datetime || w.end_time || null,
                duration_minutes: w.duration ? Math.round(w.duration / 60) : (w.duration_minutes || null),
                calories: w.calories || w.active_calories || 0,
                raw: w
            }));
            if (workouts && workouts.length > 0) {
                await saveOuraWorkouts(date, workouts);
                console.log(`✅ Workouts saved: ${workouts.length}`);
            }
        }

        // Save scores to nutrition server
        console.log('💾 Saving Oura scores to server...');
        await saveOuraScores(date, scores);
        console.log('✅ Scores saved successfully');
        
        // Log activity calories as negative entries (calories burned)
        const results = [];
//         
//         if (scores.active_calories && scores.active_calories > 0) {
//             const activeCalEntry = await addToNutritionLog(
//                 date,
//                 `🏃 Oura: Active Calories (${scores.steps || 0} steps)`,
//                 -scores.active_calories,
//                 0, 0, 0,
//                 'activity'
//             );
//             results.push({ type: 'active_calories', value: scores.active_calories });
//             console.log(`✅ Logged ${scores.active_calories} active calories burned`);
//         }
//         
//         // Resting calories
//         if (scores.total_calories && scores.active_calories) {
//             const restingCalories = scores.total_calories - scores.active_calories;
//             if (restingCalories > 0) {
//                 await addToNutritionLog(
//                     date,
//                     `😴 Oura: Resting/BMR Calories`,
//                     -Math.round(restingCalories),
//                     0, 0, 0,
//                     'activity'
//                 );
//                 results.push({ type: 'resting_calories', value: Math.round(restingCalories) });
//                 console.log(`✅ Logged ${Math.round(restingCalories)} resting calories burned`);
//             }
        }
        
        console.log(`\n✅ Sync complete for ${date}`);
        console.log(`📊 Oura Scores - Readiness: ${scores.readiness || 'N/A'}, Sleep: ${scores.sleep || 'N/A'}, Activity: ${scores.activity || 'N/A'}`);
        
        return { 
            success: true, 
            scores,
            results 
        };
        
    } catch (error) {
        console.error(`❌ Sync failed: ${error.message}`);
        return { success: false, error: error.message };
    }
}

// Get today's date in YYYY-MM-DD format
function getToday() {
    return new Date().toISOString().split('T')[0];
}

// Run sync
const targetDate = process.argv[2] || getToday();
console.log('🚀 Oura → Nutrition Sync Starting...');
console.log(`📅 Target Date: ${targetDate}`);

syncOuraToNutrition(targetDate)
    .then(result => {
        if (result.success) {
            console.log('\n✅ Sync completed successfully');
            process.exit(0);
        } else {
            console.log('\n⚠️ Sync completed with issues');
            process.exit(1);
        }
    })
    .catch(error => {
        console.error(`\n❌ Fatal error: ${error.message}`);
        process.exit(1);
    });
