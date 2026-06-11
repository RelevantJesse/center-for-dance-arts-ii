// Registration page: class picker, validation, cost summary, and
// posting charges to the local account store.
(function () {
  var form = document.getElementById("registerForm");
  var picker = document.getElementById("classPicker");
  if (!form || !picker) return;

  var summaryBox = document.getElementById("summaryBox");
  var summaryLines = document.getElementById("summaryLines");
  var summaryTotal = document.getElementById("summaryTotal");
  var regFeeEl = document.getElementById("regFee");
  var classError = document.getElementById("classError");
  var waiverError = document.getElementById("waiverError");
  var successPanel = document.getElementById("successPanel");
  var successDetail = document.getElementById("successDetail");

  // Build the class picker from the shared catalog.
  CDA_CLASSES.forEach(function (c) {
    var option = document.createElement("label");
    option.className = "class-option";
    option.innerHTML =
      '<input type="checkbox" name="classes" value="' + c.id + '">' +
      '<span class="co-name">' + c.name + '<br><span class="co-meta">' +
      c.day + " " + c.time + " &middot; " + c.teacher + " &middot; Ages " + c.ages +
      "</span></span>" +
      '<span class="co-price">$' + c.tuition + "/mo</span>";
    picker.appendChild(option);
  });

  function selectedClasses() {
    return Array.prototype.slice
      .call(form.querySelectorAll('input[name="classes"]:checked'))
      .map(function (input) {
        return CDA_CLASSES.find(function (c) { return c.id === input.value; });
      });
  }

  function updateSummary() {
    var chosen = selectedClasses();
    picker.querySelectorAll(".class-option").forEach(function (option) {
      option.classList.toggle("selected", option.querySelector("input").checked);
    });

    if (!chosen.length) {
      summaryBox.classList.add("hidden");
      return;
    }
    summaryLines.innerHTML = chosen
      .map(function (c) {
        return '<div class="summary-line"><span>' + c.name + " (monthly)</span><span>" +
          cdaFormatMoney(c.tuition) + "</span></div>";
      })
      .join("");
    regFeeEl.textContent = cdaFormatMoney(CDA_REGISTRATION_FEE);
    var total = chosen.reduce(function (sum, c) { return sum + c.tuition; }, CDA_REGISTRATION_FEE);
    summaryTotal.textContent = cdaFormatMoney(total);
    summaryBox.classList.remove("hidden");
  }

  picker.addEventListener("change", function () {
    classError.classList.remove("show");
    updateSummary();
  });

  function setFieldValidity(input, valid) {
    input.classList.toggle("invalid", !valid);
    var error = input.parentElement.querySelector(".field-error");
    if (error) error.classList.toggle("show", !valid);
    return valid;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;

    ["studentFirst", "studentLast", "studentDob", "guardianName"].forEach(function (id) {
      var input = document.getElementById(id);
      ok = setFieldValidity(input, input.value.trim() !== "") && ok;
    });

    var phone = document.getElementById("guardianPhone");
    ok = setFieldValidity(phone, /^[\d\s().+-]{7,}$/.test(phone.value.trim())) && ok;

    var email = document.getElementById("guardianEmail");
    ok = setFieldValidity(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;

    var chosen = selectedClasses();
    if (!chosen.length) {
      classError.classList.add("show");
      ok = false;
    }

    var waiver = document.getElementById("waiver");
    waiverError.classList.toggle("show", !waiver.checked);
    if (!waiver.checked) ok = false;

    if (!ok) return;

    // Record the registration as charges on the family account.
    var studentName = document.getElementById("studentFirst").value.trim() + " " +
      document.getElementById("studentLast").value.trim();
    var guardianEmail = email.value.trim();

    cdaAddStudent(guardianEmail, studentName);
    cdaAddEntry(guardianEmail, "Registration fee — " + studentName, CDA_REGISTRATION_FEE);
    chosen.forEach(function (c) {
      cdaAddEntry(guardianEmail, c.name + " tuition (first month) — " + studentName, c.tuition);
    });

    successDetail.textContent =
      studentName + " is registered for " +
      chosen.map(function (c) { return c.name; }).join(", ") +
      ". Use " + guardianEmail.toLowerCase() + " on the payments page to view your balance.";
    form.classList.add("hidden");
    successPanel.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
