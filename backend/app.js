const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/login', require('./routes/authRoutes'));
app.use('/users', require('./routes/userRoutes'));
app.use('/stores', require('./routes/storeRoutes'));
app.use('/ratings', require('./routes/ratingRoutes'));
app.use('/admin', require('./routes/adminRoutes')); // ✅ Admin routes added

app.listen(9898, () => {
  console.log("✅ Server started on http://localhost:9898");
});
