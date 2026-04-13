require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const updates = [
  { email: 'alice@example.com', phone: '+1-415-832-9021' },
  { email: 'muhammadaqib@example.com', phone: '+92-312-4758301' },
  { email: 'abdulwaheed@example.com', phone: '+92-333-9182746' },
  { email: 'ahmedkhan@example.com', phone: '+92-321-5647382' },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  for (const u of updates) {
    await User.findOneAndUpdate({ email: u.email }, { phone: u.phone });
    console.log(`Updated phone for ${u.email}`);
  }
  console.log('Done!');
  mongoose.disconnect();
});
