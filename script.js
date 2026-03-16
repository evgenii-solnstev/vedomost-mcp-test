(function () {
  var form = document.getElementById('create-form');
  var titleInput = document.getElementById('title');
  var btnSubmit = document.getElementById('btn-submit');
  var btnCancel = document.getElementById('btn-cancel');

  if (!form || !titleInput || !btnSubmit) return;

  function updateSubmitState() {
    btnSubmit.disabled = !titleInput.value.trim();
  }

  titleInput.addEventListener('input', updateSubmitState);
  titleInput.addEventListener('blur', updateSubmitState);
  updateSubmitState();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (btnSubmit.disabled) return;
    var data = new FormData(form);
    var obj = {};
    data.forEach(function (value, key) {
      obj[key] = value;
    });
    console.log('Форма отправлена:', obj);
    alert('Задание создано (демо). Данные в консоли.');
  });

  if (btnCancel) {
    btnCancel.addEventListener('click', function () {
      if (confirm('Отменить и очистить форму?')) {
        form.reset();
        updateSubmitState();
      }
    });
  }
})();
