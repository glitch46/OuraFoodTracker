const path = require('path');
const sqlite3 = require('sqlite3').verbose();

function getArg(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return fallback;
  const value = process.argv[idx + 1];
  return value === undefined ? fallback : value;
}

const dbPath = path.join(__dirname, 'nutrition.db');
const db = new sqlite3.Database(dbPath);

const date = getArg('--date', new Date().toISOString().split('T')[0]);
const meal_type = getArg('--meal_type');
const food_name = getArg('--food_name');
const calories = parseInt(getArg('--calories', '0'), 10) || 0;
const protein = parseInt(getArg('--protein', '0'), 10) || 0;
const carbs = parseInt(getArg('--carbs', '0'), 10) || 0;
const fat = parseInt(getArg('--fat', '0'), 10) || 0;

if (!meal_type || !food_name) {
  console.error('Missing required args: --meal_type and --food_name');
  console.error('Example: node add-entry.js --date 2026-02-13 --meal_type dinner --food_name "1/4 cup dry rice" --calories 150 --protein 3 --carbs 34 --fat 0');
  process.exit(1);
}

const sql = 'INSERT INTO nutrition_entries (date, meal_type, food_name, calories, protein, carbs, fat) VALUES (?, ?, ?, ?, ?, ?, ?)';
const params = [date, meal_type, food_name, calories, protein, carbs, fat];

console.log('Adding entry:', { date, meal_type, food_name, calories, protein, carbs, fat });

db.run(sql, params, function(err) {
  if (err) {
    console.error('Insert failed:', err.message);
    db.close();
    process.exit(1);
  }
  console.log('Entry added. ID:', this.lastID);
  db.close();
});
