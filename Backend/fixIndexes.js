const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/portfolio')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    const { details } = require('./src/models/Schema.js');
    
    // Drop all indexes except _id
    await details.collection.dropIndexes();
    console.log('All indexes dropped!');
    
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
