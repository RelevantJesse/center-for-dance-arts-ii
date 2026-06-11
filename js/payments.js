// Payments page: account lookup by email, ledger display, and a
// demo card-payment flow that credits the local account store.
(function () {
  var lookupForm = document.getElementById("lookupForm");
  if (!lookupForm) return;

  var lookupEmail = document.getElementById("lookupEmail");
  var lookupError = document.getElementById("lookupError");
  var accountPanel = document.getElementById("accountPanel");
  var balanceAmount = document.getElementById("balanceAmount");
  var accountMeta = document.getElementById("accountMeta");
  var ledgerEl = document.getElementById("ledger");
  var paymentForm = document.getElementById("paymentForm");
  var paymentSuccess = document.getElementById("paymentSuccess");
  var paymentDetail = document.getElementById("paymentDetail");
  var payButton = document.getElementById("payButton");

  var currentEmail = null;

  function renderAccount() {
    var account = cdaGetAccount(currentEmail);
    var balance = cdaBalance(account);

    balanceAmount.textContent = cdaFormatMoney(balance);
    accountMeta.textContent = account.email +
      (account.students.length ? " · " + account.students.join(", ") : "");

    ledgerEl.innerHTML = account.ledger
      .map(function (entry) {
        var date = new Date(entry.date).toLocaleDateString(undefined, {
          year: "numeric", month: "short", day: "numeric"
        });
        var isPayment = entry.amount < 0;
        return '<div class="ledger-row">' +
          "<span>" + date + " &mdash; " + entry.description + "</span>" +
          '<span class="' + (isPayment ? "credit" : "debit") + '">' +
          (isPayment ? "&minus;" : "") + cdaFormatMoney(Math.abs(entry.amount)) +
          "</span></div>";
      })
      .join("");

    var paidOff = balance <= 0;
    payButton.disabled = paidOff;
    if (paidOff) {
      paymentForm.classList.add("hidden");
    } else {
      paymentForm.classList.remove("hidden");
      document.getElementById("payAmount").value = balance.toFixed(2);
    }
  }

  lookupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = lookupEmail.value.trim();
    var account = email ? cdaGetAccount(email) : null;
    var found = !!account;

    lookupEmail.classList.toggle("invalid", !found);
    lookupError.classList.toggle("show", !found);
    accountPanel.classList.toggle("hidden", !found);
    if (!found) return;

    currentEmail = email;
    paymentSuccess.classList.add("hidden");
    renderAccount();
  });

  function setFieldValidity(input, valid) {
    input.classList.toggle("invalid", !valid);
    var error = input.parentElement.querySelector(".field-error");
    if (error) error.classList.toggle("show", !valid);
    return valid;
  }

  // Luhn check — catches typos without ever storing the number.
  function luhnValid(number) {
    var digits = number.replace(/[\s-]/g, "");
    if (!/^\d{13,19}$/.test(digits)) return false;
    var sum = 0;
    for (var i = 0; i < digits.length; i++) {
      var d = parseInt(digits[digits.length - 1 - i], 10);
      if (i % 2 === 1) {
        d *= 2;
        if (d > 9) d -= 9;
      }
      sum += d;
    }
    return sum % 10 === 0;
  }

  function expValid(value) {
    var match = value.trim().match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/);
    if (!match) return false;
    var month = parseInt(match[1], 10);
    var year = 2000 + parseInt(match[2], 10);
    var now = new Date();
    return year > now.getFullYear() ||
      (year === now.getFullYear() && month >= now.getMonth() + 1);
  }

  paymentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var account = cdaGetAccount(currentEmail);
    var balance = cdaBalance(account);
    var ok = true;

    var amountInput = document.getElementById("payAmount");
    var amount = parseFloat(amountInput.value);
    ok = setFieldValidity(amountInput, !isNaN(amount) && amount >= 1 && amount <= balance) && ok;

    var nameInput = document.getElementById("cardName");
    ok = setFieldValidity(nameInput, nameInput.value.trim() !== "") && ok;

    var numberInput = document.getElementById("cardNumber");
    ok = setFieldValidity(numberInput, luhnValid(numberInput.value)) && ok;

    var expInput = document.getElementById("cardExp");
    ok = setFieldValidity(expInput, expValid(expInput.value)) && ok;

    var cvcInput = document.getElementById("cardCvc");
    ok = setFieldValidity(cvcInput, /^\d{3,4}$/.test(cvcInput.value.trim())) && ok;

    if (!ok) return;

    // Demo: record the payment locally. Card details are discarded.
    cdaAddEntry(currentEmail, "Payment — card ending " +
      numberInput.value.replace(/\D/g, "").slice(-4), -amount);

    paymentForm.reset();
    paymentDetail.textContent = "Thank you! " + cdaFormatMoney(amount) +
      " has been applied to your account.";
    paymentSuccess.classList.remove("hidden");
    renderAccount();
  });
})();
