export const STATUS_LABELS = {
  draft: 'Черновик',
  proposed: 'Предложено',
  in_progress: 'В работе',
  done: 'Выполнено',
  problems: 'Проблемы',
  archive: 'Архив',
}

export const TAB_OPTIONS = [
  { value: 'all', label: 'Все' },
  { value: 'draft', label: 'Черновик' },
  { value: 'proposed', label: 'Предложено' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'done', label: 'Выполнено' },
  { value: 'problems', label: 'Проблемы' },
  { value: 'archive', label: 'Архив' },
]

/** Состояния ячейки «Исполнитель» */
export const EXECUTOR_STATE = {
  NONE: 'none',               // Нет исполнителя
  HAS_RESPONSES: 'responses',  // Есть отклики
  PENDING: 'pending',          // Исполнитель выбран, ждём ответа
  SELECTED: 'selected',        // Исполнитель выбран
}

export const TASKS_DATA = [
  { id: 1, status: 'draft', meta: '1289 • Доставка +2', title: 'Доставка и подключение бытовой техники, установка и настройка оборудования, а также консультации по эксплуатации', price: '3000 ₽', executor: null, phone: null, executorState: 'none', dateRange: '21.10–25.10', actions: [], requiredActions: [] },
  { id: 2, status: 'proposed', meta: '1289 • Доставка +2', title: 'Доставка и подключение бытовой техники, установка и настройка оборудования', price: '3000 ₽', executor: null, phone: null, executorState: 'responses', dateRange: '21.10–25.10', actions: [], requiredActions: [] },
  { id: 3, status: 'in_progress', meta: '1290 • Ремонт +1', title: 'Ремонт бытовой техники на дому', price: '1500 ₽', executor: 'Виктор Петров', phone: '+7 909 280-11-22', executorState: 'selected', dateRange: '22.10–26.10', actions: [], requiredActions: [] },
  { id: 4, status: 'done', meta: '1291 • Доставка', title: 'Доставка бытовой техники, установка и настройка оборудования и другие услуги, связанные с доставкой и ремонтом', price: '3000 ₽', executor: 'Сергей Комаров', phone: '+7 916 555-33-11', executorState: 'selected', dateRange: '21.10–25.10', actions: [{ label: 'Акт №654 от 22.06.2024', icon: 'file' }, { label: 'Чек', icon: 'card' }], requiredActions: [{ label: 'Акт №654', icon: 'file' }, { label: 'Чек', icon: 'card' }, { label: 'Не оплачено', type: 'tag' }] },
  { id: 5, status: 'problems', meta: '1292 • Установка', title: 'Установка кондиционера с выездом', price: '4500 ₽', executor: 'Виктор Петров', phone: '+7 909 280-11-22', executorState: 'selected', dateRange: '23.10–27.10', actions: [], requiredActions: [] },
  { id: 6, status: 'in_progress', meta: '1293 • Доставка', title: 'Доставка продуктов и товаров первой необходимости', price: '800 ₽', executor: null, phone: null, executorState: 'pending', dateRange: '24.10–28.10', actions: [], requiredActions: [] },
  { id: 7, status: 'draft', meta: '1294 • Ремонт', title: 'Ремонт стиральной машины', price: '2500 ₽', executor: null, phone: null, executorState: 'none', dateRange: '25.10–29.10', actions: [], requiredActions: [] },
  { id: 8, status: 'done', meta: '1295 • Подключение', title: 'Подключение и настройка телевизора и ресивера', price: '1200 ₽', executor: 'Виктор Петров', phone: '+7 909 280-11-22', executorState: 'selected', dateRange: '20.10–24.10', actions: [{ label: 'Акт №655 от 20.06.2024', icon: 'file' }], requiredActions: [{ label: 'Акт №655', icon: 'file' }] },
  { id: 9, status: 'archive', meta: '1296 • Консультация', title: 'Консультация по эксплуатации техники', price: '500 ₽', executor: 'Сергей Комаров', phone: '+7 916 555-33-11', executorState: 'selected', dateRange: '01.10–05.10', actions: [], requiredActions: [] },
  { id: 10, status: 'in_progress', meta: '1297 • Доставка +1', title: 'Доставка и установка холодильника', price: '3500 ₽', executor: null, phone: null, executorState: 'responses', dateRange: '26.10–30.10', actions: [], requiredActions: [] },
  { id: 11, status: 'problems', meta: '1298 • Ремонт', title: 'Ремонт посудомоечной машины на дому', price: '2800 ₽', executor: 'Сергей Комаров', phone: '+7 916 555-33-11', executorState: 'selected', dateRange: '22.10–26.10', actions: [], requiredActions: [] },
  { id: 12, status: 'done', meta: '1299 • Установка', title: 'Установка встроенной техники на кухне', price: '5500 ₽', executor: 'Виктор Петров', phone: null, executorState: 'selected', dateRange: '18.10–22.10', actions: [], requiredActions: [{ type: 'tag', label: 'Акт не создан' }] },
  { id: 13, status: 'draft', meta: '1300 • Доставка', title: 'Доставка мелкой бытовой техники', price: '600 ₽', executor: null, phone: null, executorState: 'none', dateRange: '27.10–31.10', actions: [], requiredActions: [] },
  { id: 14, status: 'archive', meta: '1301 • Ремонт', title: 'Ремонт микроволновой печи', price: '900 ₽', executor: 'Сергей Комаров', phone: '+7 916 555-33-11', executorState: 'selected', dateRange: '05.10–09.10', actions: [], requiredActions: [] },
  { id: 15, status: 'in_progress', meta: '1302 • Подключение', title: 'Подключение газовой плиты', price: '2000 ₽', executor: null, phone: null, executorState: 'pending', dateRange: '25.10–29.10', actions: [], requiredActions: [{ label: 'Подписать договор', icon: 'file' }] },
]

export const PAGE_SIZE = 5

export function getUniqueExecutors(data) {
  const set = new Set()
  data.forEach((t) => { if (t.executor) set.add(t.executor) })
  return Array.from(set).sort();
}

export function getCountByStatus(data) {
  const counts = { draft: 0, proposed: 0, in_progress: 0, done: 0, problems: 0, archive: 0 }
  data.forEach((t) => { if (counts[t.status] !== undefined) counts[t.status]++ })
  return counts
}
