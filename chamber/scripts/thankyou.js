// Thank you page: show the required fields sent from join.html

const params = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");

const fields = [
  { key: "first", label: "First Name" },
  { key: "last", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Mobile Phone" },
  { key: "business", label: "Business Name" },
  { key: "timestamp", label: "Submitted On" }
];

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" });
}

if (!params.has("first")) {
  const message = document.createElement("p");
  message.textContent = "No application data found. Please fill out the form on the Join page.";
  results.appendChild(message);
} else {
  const list = document.createElement("dl");
  list.className = "results-list";

  fields.forEach((field) => {
    let value = params.get(field.key) || "Not provided";
    if (field.key === "timestamp") {
      value = formatDate(value);
    }

    const term = document.createElement("dt");
    term.textContent = field.label;

    const detail = document.createElement("dd");
    detail.textContent = value;

    list.append(term, detail);
  });

  results.appendChild(list);
}
