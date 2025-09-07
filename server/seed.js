const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config({ path: __dirname + '/../.env' });

const Client = require('./models/Client');
const Deal = require('./models/Deal');
const Task = require('./models/Task');
const User = require('./models/User');

async function seed(){
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crm_dashboard';
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  const clients = JSON.parse(fs.readFileSync(__dirname + '/sample-data/clients.json'));
  const deals = JSON.parse(fs.readFileSync(__dirname + '/sample-data/deals.json'));
  const tasks = JSON.parse(fs.readFileSync(__dirname + '/sample-data/tasks.json'));

  // Clear collections
  await Client.deleteMany({});
  await Deal.deleteMany({});
  await Task.deleteMany({});
  await User.deleteMany({});

  // Insert clients (transform to remove string _id)
  const insertedClients = await Client.insertMany(clients.map(c=>({ name:c.name, email:c.email, phone:c.phone, company:c.company||'', stage:c.stage||'', region:c.region||'' })));

  // Map deals to real client ObjectIds where possible (by matching name)
  const clientMap = {};
  insertedClients.forEach(c=> clientMap[c.name]=c._id);

  const formattedDeals = deals.map(d=> ({
    title: d.title,
    clientId: clientMap[d.clientName] || (insertedClients[0] && insertedClients[0]._id),
    value: d.value,
    stage: d.stage
  }));
  await Deal.insertMany(formattedDeals);

  // Insert tasks
  await Task.insertMany(tasks.map(t=>({ title:t.title, assignedTo:t.assignedTo, due:t.due, status:t.status })));

  // Insert default users
  const users = [
    { name: 'Admin User', email: 'admin@crm.com', password: 'admin123', role: 'admin' },
    { name: 'Manager User', email: 'manager@crm.com', password: 'manager123', role: 'manager' },
    { name: 'Sales User', email: 'sales@crm.com', password: 'sales123', role: 'sales' }
  ];
  for(const u of users){
    const user = new User(u);
    await user.save();
  }

  console.log('Seeding completed');
  process.exit(0);
}

seed().catch(err=>{ console.error(err); process.exit(1); });
