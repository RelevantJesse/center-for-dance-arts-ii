// Browser-local account store. Accounts are keyed by guardian email and
// hold a transaction ledger (charges and payments). This stands in for a
// real backend; swap these functions for API calls in production.
var CDA_STORE_KEY = "cdaii.accounts.v1";

function cdaLoadAccounts() {
  try {
    return JSON.parse(localStorage.getItem(CDA_STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function cdaSaveAccounts(accounts) {
  localStorage.setItem(CDA_STORE_KEY, JSON.stringify(accounts));
}

function cdaGetAccount(email) {
  var accounts = cdaLoadAccounts();
  return accounts[email.trim().toLowerCase()] || null;
}

// Adds a ledger entry. amount > 0 is a charge, amount < 0 is a payment.
function cdaAddEntry(email, description, amount) {
  var key = email.trim().toLowerCase();
  var accounts = cdaLoadAccounts();
  if (!accounts[key]) {
    accounts[key] = { email: key, students: [], ledger: [] };
  }
  accounts[key].ledger.push({
    date: new Date().toISOString(),
    description: description,
    amount: amount
  });
  cdaSaveAccounts(accounts);
  return accounts[key];
}

function cdaAddStudent(email, studentName) {
  var key = email.trim().toLowerCase();
  var accounts = cdaLoadAccounts();
  if (!accounts[key]) {
    accounts[key] = { email: key, students: [], ledger: [] };
  }
  if (accounts[key].students.indexOf(studentName) === -1) {
    accounts[key].students.push(studentName);
  }
  cdaSaveAccounts(accounts);
}

function cdaBalance(account) {
  return account.ledger.reduce(function (sum, entry) { return sum + entry.amount; }, 0);
}
