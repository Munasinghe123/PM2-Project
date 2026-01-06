const express = require('express');
require('dotenv').config();
const cors = require('cors');

// const dataRoutes = require('./Routes/DataRoutes');

const port = process.env.PORT || 7001;
const app = express();
app.use(express.json());
app.use(cors());

//routes
//app.use('/api/data',dataRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});