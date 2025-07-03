const pool = require('../db/db');

pool.query('SELECT NOW()', (err, result) => {
  if (err) {
    console.error('Erreur de connexion :', err);
  } else {
    console.log('Connexion réussie à Supabase 🥳 Heure actuelle :', result.rows[0]);
  }
});
