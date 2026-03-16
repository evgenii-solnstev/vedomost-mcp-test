(function () {
  'use strict';

  var STATUS_KEYS = {
    draft: 'draft',
    in_progress: 'in_progress',
    done: 'done',
    problems: 'problems',
    archive: 'archive'
  };

  var STATUS_LABELS = {
    draft: 'Черновик',
    in_progress: 'В процессе',
    done: 'Выполнено',
    problems: 'Проблемы',
    archive: 'Архив'
  };

  var STATUS_TAG_CLASS = {
    draft: 'tag--default',
    in_progress: 'tag--processing',
    done: 'tag--success',
    problems: 'tag--additional',
    archive: 'tag--default'
  };

  var TAB_ORDER = ['all', 'draft', 'in_progress', 'done', 'problems', 'archive'];

  var TASKS_DATA = [
    { id: 1, status: 'draft', meta: '1289 • Доставка +2', title: 'Доставка и подключение бытовой техники, установка и настройка оборудования, а также консультации по эксплуатации', price: '3000 ₽', executor: null, dateRange: '21.10–25.10', actions: [] },
    { id: 2, status: 'draft', meta: '1289 • Доставка +2', title: 'Доставка и подключение бытовой техники, установка и настройка оборудования', price: '3000 ₽', executor: 'Виктор Петров', dateRange: '21.10–25.10', actions: [] },
    { id: 3, status: 'in_progress', meta: '1290 • Ремонт +1', title: 'Ремонт бытовой техники на дому', price: '1500 ₽', executor: 'Виктор Петров', dateRange: '22.10–26.10', actions: [] },
    { id: 4, status: 'done', meta: '1291 • Доставка', title: 'Доставка бытовой техники, установка и настройка оборудования и другие услуги, связанные с доставкой и ремонтом', price: '3000 ₽', executor: 'Сергей Комаров', dateRange: '21.10–25.10', actions: [{ label: 'Акт №654 от 22.06.2024', icon: 'file' }, { label: 'Чек', icon: 'card' }] },
    { id: 5, status: 'problems', meta: '1292 • Установка', title: 'Установка кондиционера с выездом', price: '4500 ₽', executor: 'Виктор Петров', dateRange: '23.10–27.10', actions: [] },
    { id: 6, status: 'in_progress', meta: '1293 • Доставка', title: 'Доставка продуктов и товаров первой необходимости', price: '800 ₽', executor: 'Сергей Комаров', dateRange: '24.10–28.10', actions: [] },
    { id: 7, status: 'draft', meta: '1294 • Ремонт', title: 'Ремонт стиральной машины', price: '2500 ₽', executor: null, dateRange: '25.10–29.10', actions: [] },
    { id: 8, status: 'done', meta: '1295 • Подключение', title: 'Подключение и настройка телевизора и ресивера', price: '1200 ₽', executor: 'Виктор Петров', dateRange: '20.10–24.10', actions: [{ label: 'Акт №655 от 20.06.2024', icon: 'file' }] },
    { id: 9, status: 'archive', meta: '1296 • Консультация', title: 'Консультация по эксплуатации техники', price: '500 ₽', executor: 'Сергей Комаров', dateRange: '01.10–05.10', actions: [] },
    { id: 10, status: 'in_progress', meta: '1297 • Доставка +1', title: 'Доставка и установка холодильника', price: '3500 ₽', executor: 'Виктор Петров', dateRange: '26.10–30.10', actions: [] },
    { id: 11, status: 'problems', meta: '1298 • Ремонт', title: 'Ремонт посудомоечной машины на дому', price: '2800 ₽', executor: 'Сергей Комаров', dateRange: '22.10–26.10', actions: [] },
    { id: 12, status: 'done', meta: '1299 • Установка', title: 'Установка встроенной техники на кухне', price: '5500 ₽', executor: 'Виктор Петров', dateRange: '18.10–22.10', actions: [] },
    { id: 13, status: 'draft', meta: '1300 • Доставка', title: 'Доставка мелкой бытовой техники', price: '600 ₽', executor: null, dateRange: '27.10–31.10', actions: [] },
    { id: 14, status: 'archive', meta: '1301 • Ремонт', title: 'Ремонт микроволновой печи', price: '900 ₽', executor: 'Сергей Комаров', dateRange: '05.10–09.10', actions: [] },
    { id: 15, status: 'in_progress', meta: '1302 • Подключение', title: 'Подключение газовой плиты', price: '2000 ₽', executor: 'Виктор Петров', dateRange: '25.10–29.10', actions: [] }
  ];

  var PAGE_SIZE = 5;
  var state = {
    searchQuery: '',
    statusSelect: '',
    executorSelect: '',
    tabFilter: 'all',
    visibleCount: PAGE_SIZE
  };

  var searchInput = document.querySelector('.search-input');
  var statusSelect = document.getElementById('filter-status');
  var executorSelect = document.getElementById('filter-executor');
  var segmented = document.querySelector('.segmented');
  var filterCount = document.querySelector('.filter-meta__count');
  var filterReset = document.querySelector('.filter-meta__reset');
  var tbody = document.querySelector('.tasks-table tbody');
  var loadMoreBtn = document.querySelector('.tasks-load-more .btn');

  function getUniqueExecutors() {
    var set = new Set();
    TASKS_DATA.forEach(function (t) {
      if (t.executor) set.add(t.executor);
    });
    return Array.from(set).sort();
  }

  function getCountByStatus() {
    var counts = { draft: 0, in_progress: 0, done: 0, problems: 0, archive: 0 };
    TASKS_DATA.forEach(function (t) {
      if (counts[t.status] !== undefined) counts[t.status]++;
    });
    return counts;
  }

  function matchesSearch(task, q) {
    if (!q || !q.trim()) return true;
    var lower = q.trim().toLowerCase();
    var str = [task.meta, task.title, task.executor || '', task.price].join(' ').toLowerCase();
    return str.indexOf(lower) !== -1;
  }

  function matchesStatusSelect(task, value) {
    if (!value) return true;
    return task.status === value;
  }

  function matchesExecutorSelect(task, value) {
    if (!value) return true;
    return (task.executor || '') === value;
  }

  function matchesTab(task, tab) {
    if (tab === 'all') return true;
    return task.status === tab;
  }

  function getFilteredTasks() {
    return TASKS_DATA.filter(function (task) {
      return matchesSearch(task, state.searchQuery) &&
        matchesStatusSelect(task, state.statusSelect) &&
        matchesExecutorSelect(task, state.executorSelect) &&
        matchesTab(task, state.tabFilter);
    });
  }

  function getVisibleTasks() {
    var filtered = getFilteredTasks();
    return filtered.slice(0, state.visibleCount);
  }

  function hasMore() {
    return getVisibleTasks().length < getFilteredTasks().length;
  }

  function renderTaskRow(task) {
    var executorText = task.executor || 'Без исполнителя';
    var tagClass = STATUS_TAG_CLASS[task.status] || 'tag--default';
    var statusLabel = STATUS_LABELS[task.status] || task.status;

    var actionsHtml = '';
    if (task.actions && task.actions.length > 0) {
      actionsHtml = '<div class="task-cell-actions" role="group" aria-label="Документы">';
      task.actions.forEach(function (a) {
        var icon = a.icon === 'card'
          ? '<rect x="2" y="2" width="10" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M5 6h4M5 8h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
          : '<path d="M3 2h8v10H3V2z" stroke="currentColor" stroke-width="1.5"/><path d="M5 5h4M5 7h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        actionsHtml += '<button type="button" class="btn btn--cell-action" data-task-id="' + task.id + '" data-action="' + (a.label || '').replace(/"/g, '&quot;') + '"><span class="btn__icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none">' + icon + '</svg></span>' + (a.label || '') + '</button>';
      });
      actionsHtml += '</div>';
    }

    var tr = document.createElement('tr');
    tr.setAttribute('data-task-id', task.id);
    tr.innerHTML =
      '<td class="tasks-table__td tasks-table__td--status"><span class="tag ' + tagClass + '">' + statusLabel + '</span></td>' +
      '<td class="tasks-table__td tasks-table__td--content">' +
        '<div class="task-cell-content">' +
          '<span class="task-cell-meta">' + escapeHtml(task.meta) + '</span>' +
          '<span class="task-cell-title">' + escapeHtml(task.title) + '</span>' +
          actionsHtml +
        '</div>' +
      '</td>' +
      '<td class="tasks-table__td tasks-table__td--meta">' +
        '<div class="task-cell-extra">' +
          '<span class="task-cell-price">' + escapeHtml(task.price) + '</span>' +
          '<span class="task-cell-muted">' + escapeHtml(executorText) + '</span>' +
          '<span class="task-cell-muted">' + escapeHtml(task.dateRange) + '</span>' +
        '</div>' +
      '</td>' +
      '<td class="tasks-table__td tasks-table__td--actions">' +
        '<div class="task-cell-actions-col">' +
          '<button type="button" class="btn btn--table-action" aria-label="Открыть меню" data-task-id="' + task.id + '">' +
            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
              '<circle cx="8" cy="4" r="1.25" fill="currentColor"/>' +
              '<circle cx="8" cy="8" r="1.25" fill="currentColor"/>' +
              '<circle cx="8" cy="12" r="1.25" fill="currentColor"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
      '</td>';
    return tr;
  }

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderTable() {
    if (!tbody) return;
    tbody.innerHTML = '';
    var tasks = getVisibleTasks();
    var filteredTotal = getFilteredTasks().length;
    if (filteredTotal === 0) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="4" class="tasks-table__empty">По заданным фильтрам заданий не найдено</td>';
      tbody.appendChild(tr);
    } else {
      tasks.forEach(function (task) {
        tbody.appendChild(renderTaskRow(task));
      });
    }
    updateLoadMoreButton();
  }

  function updateCount() {
    if (!filterCount) return;
    var total = getFilteredTasks().length;
    filterCount.textContent = 'Всего ' + total;
  }

  function updateLoadMoreButton() {
    if (!loadMoreBtn) return;
    var total = getFilteredTasks().length;
    if (hasMore()) {
      loadMoreBtn.style.display = '';
      loadMoreBtn.textContent = 'Загрузить ещё';
      loadMoreBtn.disabled = false;
    } else {
      loadMoreBtn.style.display = total > 0 ? '' : 'none';
      loadMoreBtn.textContent = total > 0 ? 'Загружено всё' : 'Загрузить ещё';
      loadMoreBtn.disabled = total === 0;
    }
  }

  function updateSegmentedTabs() {
    if (!segmented) return;
    var counts = getCountByStatus();
    var filteredTotal = getFilteredTasks().length;
    var labels = { all: 'Все', draft: 'Черновик', in_progress: 'В процессе', done: 'Выполнено', problems: 'Проблемы', archive: 'Архив' };
    segmented.querySelectorAll('.segmented__item').forEach(function (tab) {
      var key = tab.getAttribute('data-tab') || 'all';
      var count = key === 'all' ? filteredTotal : (counts[key] || 0);
      tab.textContent = key === 'all' ? 'Все' + (filteredTotal > 0 ? ' (' + filteredTotal + ')' : '') : (labels[key] || key) + ' (' + count + ')';
      tab.classList.toggle('segmented__item--active', state.tabFilter === key);
      tab.setAttribute('aria-selected', state.tabFilter === key ? 'true' : 'false');
    });
  }

  function fillSelects() {
    var executors = getUniqueExecutors();
    if (executorSelect) {
      var curr = executorSelect.value;
      executorSelect.innerHTML = '<option value="">Исполнитель</option>';
      executors.forEach(function (e) {
        var opt = document.createElement('option');
        opt.value = e;
        opt.textContent = e;
        executorSelect.appendChild(opt);
      });
      executorSelect.value = curr || '';
    }
    if (statusSelect) {
      var currStatus = statusSelect.value;
      statusSelect.innerHTML = '<option value="">Статусы заданий</option>';
      TAB_ORDER.forEach(function (key) {
        if (key === 'all') return;
        var opt = document.createElement('option');
        opt.value = key;
        opt.textContent = STATUS_LABELS[key];
        statusSelect.appendChild(opt);
      });
      statusSelect.value = currStatus || '';
    }
  }

  function resetFilters() {
    state.searchQuery = '';
    state.statusSelect = '';
    state.executorSelect = '';
    state.tabFilter = 'all';
    state.visibleCount = PAGE_SIZE;
    if (searchInput) searchInput.value = '';
    if (statusSelect) statusSelect.value = '';
    if (executorSelect) executorSelect.value = '';
    if (segmented) {
      var first = segmented.querySelector('.segmented__item');
      if (first) first.focus();
    }
    render();
  }

  function render() {
    renderTable();
    updateCount();
    updateSegmentedTabs();
  }

  function onSearchInput() {
    state.searchQuery = (searchInput && searchInput.value) || '';
    state.visibleCount = PAGE_SIZE;
    render();
  }

  function onStatusSelectChange() {
    state.statusSelect = (statusSelect && statusSelect.value) || '';
    state.visibleCount = PAGE_SIZE;
    render();
  }

  function onExecutorSelectChange() {
    state.executorSelect = (executorSelect && executorSelect.value) || '';
    state.visibleCount = PAGE_SIZE;
    render();
  }

  function onTabClick(e) {
    var btn = e.target.closest('.segmented__item');
    if (!btn || !segmented) return;
    state.tabFilter = btn.getAttribute('data-tab') || 'all';
    state.visibleCount = PAGE_SIZE;
    render();
  }

  function onLoadMore() {
    if (!hasMore()) return;
    state.visibleCount += PAGE_SIZE;
    render();
  }

  function onTableAction(e) {
    var btn = e.target.closest('.btn--table-action');
    if (btn) {
      var id = btn.getAttribute('data-task-id');
      console.log('Меню задания', id);
      alert('Меню задания #' + id + ' (действие можно добавить)');
    }
  }

  function onCellAction(e) {
    var btn = e.target.closest('.btn--cell-action');
    if (btn) {
      var id = btn.getAttribute('data-task-id');
      var action = btn.getAttribute('data-action') || btn.textContent.trim();
      console.log('Действие по заданию', id, action);
      alert('Действие: ' + action);
    }
  }

  if (searchInput) searchInput.addEventListener('input', onSearchInput);
  if (statusSelect) statusSelect.addEventListener('change', onStatusSelectChange);
  if (executorSelect) executorSelect.addEventListener('change', onExecutorSelectChange);
  if (segmented) segmented.addEventListener('click', onTabClick);
  if (filterReset) filterReset.addEventListener('click', resetFilters);
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', onLoadMore);
  if (tbody) {
    tbody.addEventListener('click', onTableAction);
    tbody.addEventListener('click', onCellAction);
  }

  fillSelects();
  render();
})();
