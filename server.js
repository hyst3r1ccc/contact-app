var express = require("express");
var bodyParser = require("body-parser");
var cors = require("cors");

var app = express();
app.use(bodyParser.json());
app.use(cors());

// Имитация базы данных (массив в памяти)
var contacts = [
  { _id: "1", username: "Иван", email: "ivan@mail.ru", telephone: { mobile: "123", home: "456" } },
  { _id: "2", username: "Пётр", email: "petr@mail.ru", telephone: { mobile: "789", home: "012" } }
];

// Генератор ID
function generateId() {
  return Date.now().toString();
}

// --- МАРШРУТЫ API ---

app.get("/api/contacts", function(req, res) {
  res.status(200).json(contacts);
});

app.post("/api/contacts", function(req, res) {
  var newContact = req.body;
  if (!newContact || !newContact.username) {
    return res.status(400).json({ error: "Необходимо указать имя." });
  }
  newContact._id = generateId();
  contacts.push(newContact);
  res.status(201).json(newContact);
});

app.get("/api/contacts/:id", function(req, res) {
  var contact = contacts.find(c => c._id === req.params.id);
  if (!contact) return res.status(404).json({ error: "Контакт не найден" });
  res.status(200).json(contact);
});

app.put("/api/contacts/:id", function(req, res) {
  var index = contacts.findIndex(c => c._id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Контакт не найден" });
  var updatedContact = { ...contacts[index], ...req.body };
  updatedContact._id = req.params.id;
  contacts[index] = updatedContact;
  res.status(200).json(updatedContact);
});

app.delete("/api/contacts/:id", function(req, res) {
  var index = contacts.findIndex(c => c._id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Контакт не найден" });
  contacts.splice(index, 1);
  res.status(200).json({ success: true });
});

const path = require('path');

// Раздача статических файлов Angular
app.use(express.static(path.join(__dirname, 'dist/contact-app/browser')));

// Все остальные GET-запросы (не API) отправляем на index.html Angular
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/contact-app/browser/index.html'));
});

// Запуск сервера
const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', function() {
  console.log(`Приложение запущено на порту ${PORT} (данные в памяти)`);
});