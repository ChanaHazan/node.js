const express = require('express');
const mongoose = require('mongoose'); // ייבוא של mongoose
const app = express();

// מחרוזת ההתחברות שהעתקת מהאתר של MongoDB
const dbURI = 'mongodb+srv://ch0527119706_db_user:Ha91XehjGYGTAjbb@clusterchani.8fefhe5.mongodb.net/?appName=ClusterChani';

// התחברות למסד הנתונים
mongoose.connect(dbURI)
  .then(() => {
    console.log("Connected to MongoDB successfully!");
    // רק אחרי שהתחברנו למסד הנתונים, נפעיל את השרת
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("Connection error:", err);
  });