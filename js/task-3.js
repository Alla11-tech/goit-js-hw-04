const profile = {
  username: "Jacob",
  playTime: 300,

  // Метод змінює ім'я користувача
  changeUsername(newName) {
    this.username = newName;
  },

  // Метод додає години до playTime
  updatePlayTime(hours) {
    this.playTime += hours;
  },

  // Метод повертає інформацію у форматі рядка
  getInfo() {
    return `${this.username} has ${this.playTime} active hours!`;
  },
};

// Код для перевірки (залишаємо для ментора)
console.log(profile.getInfo()); // "Jacob has 300 active hours!"

profile.changeUsername("Marco");
console.log(profile.getInfo()); // "Marco has 300 active hours!"

profile.updatePlayTime(20);
console.log(profile.getInfo()); // "Marco has 320 active hours!"