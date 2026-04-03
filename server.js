const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const DB_FILE = "database.json";

function readDB(){
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data){
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// إرسال طلب
app.post("/send-order", (req,res)=>{
  let db = readDB();
  let order = req.body;

  db.orders.push(order);

  // إحصائيات
  let today = new Date().toISOString().slice(0,10);
  let month = today.slice(0,7);

  db.stats.total += order.total;
  db.stats.daily[today] = (db.stats.daily[today] || 0) + order.total;
  db.stats.monthly[month] = (db.stats.monthly[month] || 0) + order.total;

  writeDB(db);
  res.send("OK");
});

// جلب الطلبات للمطبخ
app.get("/orders", (req,res)=>{
  let db = readDB();
  res.json(db.orders);
});

// إنهاء الطلب
app.post("/done", (req,res)=>{
  let db = readDB();
  db.orders = db.orders.filter(o => o.id != req.body.id);
  writeDB(db);
  res.send("DONE");
});

// جلب المنيو
app.get("/menu", (req,res)=>{
  let db = readDB();
  res.json(db.menu);
});

// إضافة منتج
app.post("/add-menu", (req,res)=>{
  let db = readDB();
  db.menu.push(req.body);
  writeDB(db);
  res.send("ADDED");
});

// الإحصائيات
app.get("/stats", (req,res)=>{
  let db = readDB();
  res.json(db.stats);
});

app.listen(3000, ()=> console.log("Server running on port 3000"));