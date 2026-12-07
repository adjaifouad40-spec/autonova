// =========================================================
//  Validation des formulaires (inscription et contact)
//  Chaque champ porte data-rules : "required", "email", "phone",
//  "min:2"... Les messages s'affichent sous le champ.
// =========================================================

const validators = {
  required: (v) => v.trim() !== "" || "Ce champ est obligatoire.",
  email: (v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Adresse e-mail invalide.",
  phone: (v) => v === "" || /^[+0-9 ().-]{8,20}$/.test(v) || "Numéro de téléphone invalide.",
  min: (v, n) => v.trim().length >= Number(n) || `Au moins ${n} caractères.`,
  checked: (v, n, field) => field.checked || "Tu dois accepter pour continuer.",
  choice: (v, n, field) => Boolean(field.form.querySelector(`[name="${field.name}"]:checked`)) || "Choisis une réponse.",
  year: (v) => v === "" || (Number(v) >= 1980 && Number(v) <= new Date().getFullYear()) || `Année entre 1980 et ${new Date().getFullYear()}.`,
  km: (v) => v === "" || (Number(v) >= 0 && Number(v) <= 1000000) || "Kilométrage invalide.",
  price: (v) => v === "" || Number(v) >= 100000 || "Indique un prix d'au moins 100 000 F CFA.",
};

function validateField(field) {
  const rules = (field.dataset.rules || "").split(" ").filter(Boolean);
  let message = "";
  for (const rule of rules) {
    const [name, arg] = rule.split(":");
    const result = validators[name](field.value, arg, field);
    if (result !== true) {
      message = result;
      break;
    }
  }
  const wrapper = field.closest(".field, .checkbox-field");
  if (wrapper) {
    wrapper.classList.toggle("invalid", message !== "");
    const error = wrapper.querySelector(".error");
    if (error) error.textContent = message;
  }
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

function setupForm(form) {
  const fields = form.querySelectorAll("[data-rules]");
  const success = form.querySelector(".form-success");

  // Validation en direct, une fois que l'utilisateur a quitté le champ
  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  function showStatus(text, isError) {
    success.textContent = text;
    success.classList.add("visible");
    success.classList.toggle("is-error", Boolean(isError));
    success.focus();
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const results = [...fields].map(validateField);
    if (results.includes(false)) {
      form.querySelector("[aria-invalid='true']").focus();
      return;
    }
    const firstName = form.querySelector("[name='prenom']")?.value.trim();

    // Formulaire relié à une adresse e-mail (data-endpoint) : on envoie vraiment
    if (form.dataset.endpoint) {
      const button = form.querySelector("[type='submit']");
      const label = button.textContent;
      button.disabled = true;
      button.textContent = "Envoi…";
      try {
        const data = Object.fromEntries(new FormData(form));
        data._subject = `AutoNova : ${data.sujet || "nouveau message"} (${firstName})`;
        data._replyto = data.email;
        data._template = "table";
        const response = await fetch(form.dataset.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || String(result.success) === "false") throw new Error(result.message || response.status);
      } catch (error) {
        showStatus("Le message n'est pas parti. Vérifie ta connexion et réessaie, ou écris-nous directement par e-mail.", true);
        return;
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    }

    // Sinon (site statique) : simple confirmation
    showStatus(form.dataset.success.replace("{prenom}", firstName || ""));
    form.reset();
    fields.forEach((f) => f.removeAttribute("aria-invalid"));
  });
}

document.querySelectorAll("form[data-validate]").forEach(setupForm);

// Page d'inscription : modèle pré-rempli depuis le catalogue (inscription.html?modele=...)
const modelSelect = document.getElementById("modele");
const wanted = new URLSearchParams(window.location.search).get("modele");
if (modelSelect && wanted) {
  const option = [...modelSelect.options].find((o) => o.value === wanted);
  if (option) modelSelect.value = wanted;
}
