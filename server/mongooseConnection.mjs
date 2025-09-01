const mongoose = require('mongoose');

// URL для підключення до MongoDB.
// 'mongodb://localhost:27017' - це стандартний URL для локального сервера.
// Після 27017/ ви вказуєте назву вашої бази даних (наприклад, 'my-database').
const dbURL = 'mongodb://localhost:27017/my-database';

// Асинхронна функція для підключення до бази даних
async function connectToMongoDB() {
  try {
    // Встановлюємо з'єднання
    await mongoose.connect(dbURL);
    console.log('Successfully connected to MongoDB!');

    // Далі тут можна писати код для роботи з базою даних.
    // Наприклад, створити схему та модель.

  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
  }
}

// Запускаємо функцію підключення
connectToMongoDB();

// Визначаємо схему для колекції 'users'
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: Number
});

// Створюємо модель на основі схеми
const User = mongoose.model('User', userSchema);

// Приклад використання: додаємо нового користувача
async function addUser(name, email, age) {
  const newUser = new User({
    name,
    email,
    age
  });
  try {
    await newUser.save();
    console.log(`User ${name} added successfully!`);
  } catch (error) {
    console.error('Error adding user:', error);
  }
}

// Приклад використання функції додавання
// addUser('Ivan Ivanov', 'ivan@example.com', 30);
// addUser('Maria Petrova', 'maria@example.com', 25);

// Приклад використання: отримуємо всіх користувачів
async function findUsers() {
  try {
    const users = await User.find({});
    console.log('All users:', users);
  } catch (error) {
    console.error('Error finding users:', error);
  }
}

// Запускаємо функцію пошуку користувачів
// findUsers();
