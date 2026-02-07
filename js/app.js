/*
 * Типів транзакцій всього два.
 * Можна покласти або зняти гроші з рахунку.
 */
const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

/*
 * Кожна транзакція - це об'єкт з властивостями: id, type і amount
 */
const account = {
  // Поточний баланс рахунку
  balance: 0,

  // Історія транзакцій
  transactions: [],

  /*
   * Метод створює і повертає об'єкт транзакції.
   * Приймає суму і тип транзакції.
   */
  createTransaction(amount, type) {
    return {
      id: this.transactions.length + 1,
      type: type,
      amount: amount,
    };
  },

  /*
   * Метод відповідає за додавання суми до балансу.
   * Приймає суму транзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій
   */
  deposit(amount) {
    if (amount <= 0) {
      console.log("Сума поповнення має бути більшою за нуль.");
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
    this.balance += amount;
    console.log(
      `Рахунок поповнено на ${amount}. Поточний баланс: ${this.balance}`,
    );
  },

  /*
   * Метод відповідає за зняття суми з балансу.
   * Приймає суму транзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій.
   *
   * Якщо amount більше, ніж поточний баланс, виводь повідомлення
   * про те, що зняття такої суми не можливо, недостатньо коштів.
   */
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Зняття такої суми неможливе, недостатньо коштів.");
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
    this.balance -= amount;
    console.log(`Знято ${amount}. Поточний баланс: ${this.balance}`);
  },

  /*
   * Метод повертає поточний баланс
   */
  getBalance() {
    return this.balance;
  },

  /*
   * Метод шукає і повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
    // Використовуємо цикл for...of або метод find
    for (const transaction of this.transactions) {
      if (transaction.id === id) {
        return transaction;
      }
    }
    return null; // Якщо транзакцію не знайдено
  },

  /*
   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */
  getTransactionTotal(type) {
    let total = 0;
    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        total += transaction.amount;
      }
    }
    return total;
  },
};

// 1. Поповнюємо баланс
account.deposit(1000);

account.deposit(500);

// 2. Знімаємо кошти
account.withdraw(300);

// 3. Спроба зняти більше, ніж є
account.withdraw(2000);

// 4. Перевірка поточного балансу
console.log("Поточний баланс:", account.getBalance());

// 5. Перегляд історії (має бути 3 транзакції: deposit, deposit, withdraw)
console.log("Історія транзакцій:", account.transactions);

// 6. Пошук детальної інформації про транзакцію з ID 2
console.log("Деталі транзакції ID=2:", account.getTransactionDetails(2));

// 7. Підрахунок загальної суми поповнень (DEPOSIT)
console.log(
  "Всього поповнено:",
  account.getTransactionTotal(Transaction.DEPOSIT),
);

// 8. Підрахунок загальної суми зняттів (WITHDRAW)
console.log("Всього знято:", account.getTransactionTotal(Transaction.WITHDRAW));
