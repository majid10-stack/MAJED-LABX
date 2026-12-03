
const experiments = {
  physics: {
    title: "مختبر الفيزياء",
    description: "استكشف تجارب الحركة والقوى والطاقة."
  },
  chemistry: {
    title: "مختبر الكيمياء",
    description: "استكشف المواد والتفاعلات الكيميائية."
  },
  biology: {
    title: "مختبر الأحياء",
    description: "استكشف الخلايا والأنسجة والكائنات الحية."
  },
  medical: {
    title: "مختبر الفيزياء الطبية",
    description: "استكشف التطبيقات الفيزيائية في المجال الطبي."
  }
};

const dialog = document.getElementById("experimentDialog");

document.querySelectorAll("[data-experiment]").forEach(button => {
  button.addEventListener("click", () => {
    const item = experiments[button.dataset.experiment];

    if (!item || !dialog) return;

    document.getElementById("dialogTitle").textContent = item.title;
    document.getElementById("dialogDescription").textContent = item.description;

    dialog.showModal();
  });
});

document.getElementById("closeDialog")?.addEventListener("click", () => {
  dialog?.close();
});

document.getElementById("dialogOk")?.addEventListener("click", () => {
  dialog?.close();
});

dialog?.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});
