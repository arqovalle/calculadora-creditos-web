"use strict";

function calculateLoan(amount, annualRate, months, method) {
  const monthlyRate = annualRate / 1200;
  const monthlyPrincipal = amount / months;
  const fixedPayment = monthlyRate === 0
    ? monthlyPrincipal
    : amount * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));

  const rows = [];
  let balance = amount;
  let totalInterest = 0;

  for (let month = 1; month <= months; month++) {
    const interest = balance * monthlyRate;
    let principal = balance;
    if (month < months) {
      if (method === "variable") {
        principal = monthlyPrincipal;
      } else {
        // Evaluate the principal directly to avoid subtracting nearly equal
        // interest and payment values on high-rate, long-term simulations.
        principal = fixedPayment * Math.exp((month - months - 1) * Math.log1p(monthlyRate));
      }
    }
    balance = month === months ? 0 : Math.max(0, balance - principal);
    totalInterest += interest;
    const payment = method === "fixed" && month < months ? fixedPayment : principal + interest;
    rows.push({ month, principal, interest, payment, balance });
  }

  return { rows, totalInterest, totalPayment: amount + totalInterest };
}

function mountCalculator() {
  const byId = (id) => document.getElementById(id);
  const form = byId("loan-form");
  const schedule = byId("schedule");
  const scheduleBody = byId("schedule-body");
  const columnLabels = Array.from(schedule.querySelectorAll("thead th"), (header) => header.textContent);
  const fields = ["amount", "rate", "months"].map(byId);
  const currency = new Intl.NumberFormat("es-GT", { style: "currency", currency: "GTQ" });
  const percent = new Intl.NumberFormat("es-GT", { style: "percent", maximumFractionDigits: 1 });
  const money = (value) => currency.format(value);
  const setText = (id, value) => { byId(id).textContent = value; };
  let activeRows = [];
  let announcementTimer;

  function renderSchedule() {
    if (!schedule.open) return;

    const fragment = document.createDocumentFragment();
    for (const row of activeRows) {
      const tr = document.createElement("tr");
      tr.setAttribute("role", "row");
      const month = document.createElement("th");
      month.scope = "row";
      month.setAttribute("role", "rowheader");
      tr.append(month);

      const values = [row.month, money(row.payment), money(row.principal), money(row.interest), money(row.balance)];
      values.forEach((value, index) => {
        const cell = index === 0 ? month : tr.insertCell();
        if (index > 0) cell.setAttribute("role", "cell");

        const label = document.createElement("span");
        label.className = "cell-label";
        label.setAttribute("aria-hidden", "true");
        label.textContent = columnLabels[index];
        cell.append(label, String(value));
      });
      fragment.append(tr);
    }
    scheduleBody.replaceChildren(fragment);
  }

  function render() {
    const invalid = fields.filter((field) => !field.validity.valid);
    const hasErrors = invalid.length > 0;
    for (const field of fields) {
      const valid = field.validity.valid;
      const errorId = field.id + "-error";
      const descriptions = field.id === "rate" ? ["rate-help"] : [];
      if (!valid) descriptions.push(errorId);
      if (descriptions.length) {
        field.setAttribute("aria-describedby", descriptions.join(" "));
      } else {
        field.removeAttribute("aria-describedby");
      }
      field.setAttribute("aria-invalid", String(!valid));
      byId(errorId).hidden = valid;
    }

    const method = form.elements.method.value;
    const isVariable = method === "variable";
    setText("method-help", isVariable
      ? "Abonas el mismo capital cada mes. La cuota baja con el saldo."
      : "Pagas la misma cuota cada mes. El interés depende del saldo.");

    byId("result-content").hidden = hasErrors;
    byId("result-empty").hidden = !hasErrors;
    schedule.hidden = hasErrors;
    const lastPayment = byId("last-payment");
    lastPayment.hidden = !isVariable;
    clearTimeout(announcementTimer);

    if (hasErrors) {
      activeRows = [];
      scheduleBody.replaceChildren();
      setText("announcement", "Corrige los datos marcados para calcular la cuota.");
      return;
    }

    const [amount, rate, months] = fields.map((field) => field.valueAsNumber);
    const { rows, totalInterest, totalPayment } = calculateLoan(amount, rate, months, method);
    activeRows = rows;
    const firstInstallment = money(rows[0].payment);
    const interestShare = totalInterest / totalPayment;

    setText("payment-label", isVariable ? "Primera cuota" : "Cuota mensual");
    setText("payment-value", firstInstallment);
    byId("payment-value").classList.toggle("long", firstInstallment.length > 11);
    lastPayment.textContent = "Última cuota " + money(rows.at(-1).payment);
    setText("total-interest", money(totalInterest));
    setText("total-payment", money(totalPayment));
    setText("principal-share", percent.format(1 - interestShare));
    setText("interest-share", percent.format(interestShare));
    byId("interest-segment").style.inlineSize = (interestShare * 100) + "%";
    renderSchedule();

    announcementTimer = setTimeout(() => {
      setText("announcement", (isVariable ? "Primera cuota " : "Cuota mensual ") +
        firstInstallment + ". Intereses totales " + money(totalInterest) + ".");
    }, 370);
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  schedule.addEventListener("toggle", renderSchedule);
  render();
}

if (typeof document !== "undefined") mountCalculator();
