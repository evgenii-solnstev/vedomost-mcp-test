import React, { useState, useRef, useEffect } from 'react'
import {
  Layout,
  Menu,
  Typography,
  Button,
  Tabs,
  Tag,
  Space,
  Avatar,
  Card,
  Input,
  Select,
  Dropdown,
  Modal,
  Alert,
  Form,
  Segmented,
} from 'antd'
import {
  ArrowLeftOutlined,
  LinkOutlined,
  CopyOutlined,
  EyeOutlined,
  MoreOutlined,
  FileTextOutlined,
  BellOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  UserOutlined,
  UsergroupAddOutlined,
  SendOutlined,
  UploadOutlined,
} from '@ant-design/icons'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { TASKS_DATA, STATUS_LABELS, EXECUTOR_STATE } from '../data/tasksData'
import './TasksPageLayout.css'
import './TaskDetailPage.css'

const { Sider, Content } = Layout
const { Title, Text } = Typography

function getNavActionsForTask(data) {
  const { status, executorState } = data
  if (status === 'draft') {
    return [
      { id: 'continue', label: 'Продолжить задание', type: 'primary' },
      { id: 'cancel', label: 'Отменить', type: 'secondary' },
      { id: 'delete', label: 'Удалить задание', type: 'more' },
    ]
  }

  if (status === 'proposed') {
    return [
      { id: 'select-executor', label: 'Выбрать исполнителя', type: 'primary' },
      { id: 'cancel', label: 'Отменить', type: 'secondary' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  if (status === 'refused') {
    return [
      { id: 'mark-failed', label: 'Пометить как не выполнено', type: 'secondary' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  if (status === 'in_progress') {
    return [
      { id: 'mark-completed', label: 'Отметить выполненным', type: 'primary' },
      { id: 'mark-failed', label: 'Отметить как невыполненное', type: 'secondary' },
      { id: 'cancel', label: 'Отменить задание', type: 'more' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  if (status === 'problems') {
    return [
      { id: 'finish', label: 'Завершить задание', type: 'primary' },
      { id: 'need-rework', label: 'Требуется доработка', type: 'secondary' },
      { id: 'mark-failed', label: 'Пометить как не выполнено', type: 'secondary' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  if (status === 'done') {
    return [
      { id: 'create-act', label: 'Создать акт', type: 'primary' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  if (status === 'archive') {
    return [
      { id: 'delete', label: 'Удалить задание', type: 'secondary' },
      { id: 'duplicate', label: 'Дублировать', type: 'more' },
    ]
  }

  return [
    { id: 'continue', label: 'Продолжить задание', type: 'primary' },
    { id: 'cancel', label: 'Отменить', type: 'secondary' },
    { id: 'delete', label: 'Удалить задание', type: 'more' },
  ]
}

const menuItems = [
  { key: 'general', label: 'Общее' },
  { key: 'invitations', label: 'Приглашения' },
  { key: 'tasks', label: 'Задания' },
  { key: 'executors', label: 'Исполнители' },
  { key: 'contracts', label: 'Документы' },
  { key: 'handbooks', label: 'Справочники' },
  { key: 'help', label: 'Помощь' },
]

// Отклики — список исполнителей, откликнувшихся на задание (по макету Figma)
const RESPONSES_MOCK = [
  {
    id: 'r1',
    name: 'Константин Дятлов',
    initials: 'КД',
    subtitle: '12 заданий на платформе',
    phone: '+7 916 111-22-33',
    status: 'Готов работать',
    statusColor: 'success',
    employment: 'Самозанятый',
    citizenship: 'Россия',
    onPlatformSince: 'С 02.02.2025',
    cooperation: 'По 3 задачам',
    totalCompleted: '12 заданий в 2 категориях',
    categories: ['Доставка', 'Сборка'],
  },
  {
    id: 'r2',
    name: 'Владимир Тюленев',
    initials: 'ВТ',
    subtitle: 'Вы сотрудничали по 3 задачам',
    phone: '+7 916 342-56-78',
    status: 'Отсутствует договор',
    statusColor: 'warning',
    employment: 'Самозанятый',
    citizenship: 'Россия',
    onPlatformSince: 'С 02.02.2025',
    cooperation: 'По 3 задачам',
    totalCompleted: '12 заданий в 2 категориях',
    categories: ['Доставка', 'Сборка'],
  },
  {
    id: 'r3',
    name: 'Анна Ильина',
    initials: 'АИ',
    subtitle: 'Вы сотрудничали по 1 задаче',
    phone: '+7 916 333-44-55',
    status: 'Не подключен «Мой налог»',
    statusColor: 'warning',
    employment: 'ИП',
    citizenship: 'Россия',
    onPlatformSince: 'С 15.03.2025',
    cooperation: 'По 1 задаче',
    totalCompleted: '8 заданий в 1 категории',
    categories: ['Доставка'],
  },
  {
    id: 'r4',
    name: 'Роман Смирнов',
    initials: 'РС',
    subtitle: 'Ещё не выполнял заданий',
    phone: '+7 916 444-55-66',
    status: 'Не подписаны документы',
    statusColor: 'warning',
    employment: 'Самозанятый',
    citizenship: 'Россия',
    onPlatformSince: 'С 10.01.2025',
    cooperation: null,
    totalCompleted: '0 заданий',
    categories: [],
  },
  {
    id: 'r5',
    name: 'Елена Петрова',
    initials: 'ЕП',
    subtitle: '10 заданий на платформе',
    phone: '+7 916 555-66-77',
    status: 'Истек срок договора',
    statusColor: 'error',
    employment: 'Самозанятый',
    citizenship: 'Россия',
    onPlatformSince: 'С 05.05.2025',
    cooperation: null,
    totalCompleted: '10 заданий в 3 категориях',
    categories: ['Доставка', 'Ремонт', 'Сборка'],
  },
  {
    id: 'r6',
    name: 'Дмитрий Ковалев',
    initials: 'ДК',
    subtitle: 'Вы сотрудничали по 1 задаче',
    phone: '+7 916 666-77-88',
    status: 'Работа приостановлена',
    statusColor: 'error',
    employment: 'Физлицо',
    citizenship: 'Россия',
    onPlatformSince: 'С 20.07.2025',
    cooperation: 'По 1 задаче',
    totalCompleted: '4 задания в 1 категории',
    categories: ['Ремонт'],
  },
]

const COMMENTS_MOCK = [
  {
    id: 'c1',
    author: 'Алексей Морозов',
    initials: 'АМ',
    date: '10.08.2025',
    edited: true,
    text: 'Исполнитель из средней азии, сейчас не можем предложить условия. Вернуться к нему позже, как начнем набор',
  },
  {
    id: 'c2',
    author: 'Алексей Морозов',
    initials: 'АМ',
    date: '10.08.2025',
    edited: false,
    text: 'Новый комментарий про исполнителя. Например, ждем данные от исполнителя',
  },
]

const ACTOR_EMPLOYEE_1 = { name: 'Алексей Морозов', initials: 'А', color: '#B37FEB' }
const ACTOR_EMPLOYEE_2 = { name: 'Евгений Солнцев', initials: 'Е', color: '#B37FEB' }

function buildHistoryEvents(status, executorName) {
  const execInitial = executorName ? executorName.charAt(0) : 'И'
  const executor = { name: executorName || 'Исполнитель', initials: execInitial, color: '#85A5FF' }
  const e1 = ACTOR_EMPLOYEE_1
  const e2 = ACTOR_EMPLOYEE_2

  const base = [
    { actor: e1, text: `${e1.name} создал задание`, date: '01.08.2025' },
  ]

  if (status === 'draft') return base.slice().reverse()

  const proposed = [
    ...base,
    { actor: e1, text: `${e1.name} предложил задание`, date: '03.08.2025' },
  ]

  if (status === 'in_progress') {
    const events = [
      ...proposed,
      { actor: executor, text: `${executor.name} откликнулся на задание`, date: '05.08.2025' },
      { actor: e2, text: `${e2.name} принял отклик`, date: '06.08.2025' },
      { actor: executor, text: `${executor.name} принял задание`, date: '07.08.2025' },
      { actor: e1, text: `${e1.name} перевёл статус «в работе»`, date: '08.08.2025' },
    ]
    return events.slice().reverse()
  }

  if (status === 'done') {
    const events = [
      ...proposed,
      { actor: executor, text: `${executor.name} откликнулся на задание`, date: '04.08.2025' },
      { actor: e2, text: `${e2.name} принял отклик`, date: '05.08.2025' },
      { actor: executor, text: `${executor.name} принял задание`, date: '06.08.2025' },
      { actor: e1, text: `${e1.name} перевёл статус «в работе»`, date: '08.08.2025' },
      { actor: executor, text: `${executor.name} отметил задание выполненным`, date: '15.08.2025' },
      { actor: e2, text: `${e2.name} завершил задание`, date: '16.08.2025' },
      { actor: e1, text: `${e1.name} создал акт`, date: '17.08.2025' },
      { actor: e2, text: `${e2.name} подписал акт`, date: '18.08.2025' },
    ]
    return events.slice().reverse()
  }

  if (status === 'problems') {
    const events = [
      ...proposed,
      { actor: executor, text: `${executor.name} откликнулся на задание`, date: '04.08.2025' },
      { actor: e2, text: `${e2.name} принял отклик`, date: '05.08.2025' },
      { actor: executor, text: `${executor.name} принял задание`, date: '06.08.2025' },
      { actor: e1, text: `${e1.name} перевёл статус «в работе»`, date: '08.08.2025' },
      { actor: e2, text: `${e2.name} отметил задание невыполненным`, date: '14.08.2025' },
      { actor: e1, text: `${e1.name} требуется доработать задание`, date: '15.08.2025' },
    ]
    return events.slice().reverse()
  }

  if (status === 'archive') {
    const events = [
      ...proposed,
      { actor: executor, text: `${executor.name} откликнулся на задание`, date: '04.08.2025' },
      { actor: e2, text: `${e2.name} принял отклик`, date: '05.08.2025' },
      { actor: executor, text: `${executor.name} принял задание`, date: '06.08.2025' },
      { actor: e1, text: `${e1.name} перевёл статус «в работе»`, date: '08.08.2025' },
      { actor: executor, text: `${executor.name} отметил задание выполненным`, date: '12.08.2025' },
      { actor: e2, text: `${e2.name} завершил задание`, date: '13.08.2025' },
      { actor: e1, text: `${e1.name} создал акт`, date: '14.08.2025' },
      { actor: e2, text: `${e2.name} подписал акт`, date: '15.08.2025' },
      { actor: e1, text: `${e1.name} перевёл задание в архив`, date: '20.08.2025' },
    ]
    return events.slice().reverse()
  }

  return proposed.slice().reverse()
}

// Данные для прототипа детальной страницы (из макета Figma)
const DETAIL_MOCK = {
  status: 'proposed',
  statusLabel: 'Предложено',
  executorState: 'none',
  requiredActions: [],
  title: 'Настройка, оптимизация, обучение персонала и круглосуточная поддержка',
  totalPrice: '4800 ₽',
  servicesCount: '2 услуги',
  onMarketplace: true,
  description: 'Необходимо установить бытовую техники, провести мелкий ремонт, вывоз мусора, утилизация старой мебели и техники. Также выполнить работы по сантехнике и электрике. Бытовой техники, мелкий ремонт, вывоз мусора, утилизация старой мебели и техники. Также выполнить работы по сантехнике и электрике. Ищем крутых пацанов',
  when: '21.10–25.10',
  where: 'Москва, Волоколамское шоссе 71/2, ресторан «Портофино», напротив бульвара',
  services: [
    { name: 'Доставка', desc: 'Доставка пиццы до получателя', pricePerUnit: '1200 ₽/услуга • 2 шт', total: '2400 ₽', num: 1 },
    { name: 'Доставка', desc: 'Установка бытовой техники, мелкий ремонт, вывоз мусора, утилизация старой мебели и техники. Также выполняем работы по сантехнике и электрике.', pricePerUnit: '1200 ₽/услуга • 2 шт', total: '2400 ₽', num: 2 },
  ],
  executor: { name: 'Аджумалин Неврузов', phone: '+7 961 280-11-27', initials: 'АН' },
  responsesCount: 7,
  commentsCount: 2,
  responses: RESPONSES_MOCK,
}

export default function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const fromTask = location.state?.fromTask

  const [activeTab, setActiveTab] = useState(fromTask?.activeTab ?? 'details')
  const [selectedResponseId, setSelectedResponseId] = useState(fromTask?.selectedResponseId ?? null)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState(COMMENTS_MOCK)
  const [animatingId, setAnimatingId] = useState(null)
  const commentsEndRef = useRef(null)
  const [offeredResponseId, setOfferedResponseId] = useState(fromTask?.offeredResponseId ?? null)
  const [offerAccepted, setOfferAccepted] = useState(fromTask?.offerAccepted ?? false)
  const [docStatusByExecutor, setDocStatusByExecutor] = useState(fromTask?.docStatusByExecutor ?? {})
  const [isCreateDocModalOpen, setIsCreateDocModalOpen] = useState(false)
  const [docModalExecutor, setDocModalExecutor] = useState(null)
  const [docSourceMode, setDocSourceMode] = useState('template')

  const task = TASKS_DATA.find((t) => String(t.id) === id)
  const data = task
    ? {
        ...DETAIL_MOCK,
        title: task.title,
        totalPrice: task.price,
        when: task.dateRange,
        status: task.status,
        statusLabel: STATUS_LABELS[task.status] ?? task.status,
        executorState: task.executorState ?? 'none',
        requiredActions: task.requiredActions ?? [],
        executor: task.executor
          ? {
              name: task.executor,
              phone: task.phone,
              initials: task.executor.split(/\s+/).map(s => s[0]).join('').slice(0, 2).toUpperCase(),
            }
          : DETAIL_MOCK.executor,
        responses: task.id === 7 ? [] : (DETAIL_MOCK.responses ?? []),
      }
    : DETAIL_MOCK
  const [taskStatus, setTaskStatus] = useState(fromTask?.taskStatus ?? data.status)

  const responsesList = data.responses ?? []
  const selectedResponse = selectedResponseId
    ? responsesList.find((r) => r.id === selectedResponseId)
    : null

  useEffect(() => {
    if (fromTask) return
    if (taskStatus !== 'proposed') return
    if (activeTab !== 'responses') setActiveTab('responses')
    if (!selectedResponseId && responsesList.length > 0) {
      setSelectedResponseId(responsesList[0].id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectedResponseDocStatus = selectedResponse
    ? docStatusByExecutor[selectedResponse.id] ?? 'initial'
    : 'initial'

  const shouldHideOfferButton =
    !!selectedResponse && offeredResponseId === selectedResponse.id

  const displayStatus = (() => {
    if (!selectedResponse) return { label: '', color: 'default' }
    if (selectedResponseDocStatus === 'signed') return { label: 'Готов к работе', color: 'green' }
    if (selectedResponseDocStatus === 'waiting_employee') return { label: 'Не подписаны документы', color: 'orange' }
    return { label: selectedResponse.status, color: selectedResponse.statusColor }
  })()

  const navActions = getNavActionsForTask({ ...data, status: taskStatus }) ?? []
  const primaryAction = navActions.find((a) => a.type === 'primary')
  const secondaryActions = navActions.filter((a) => a.type === 'secondary')
  const moreActions = navActions.filter((a) => a.type === 'more')

  useEffect(() => {
    if (fromTask?.scrollY != null) {
      window.scrollTo(0, fromTask.scrollY)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleNavAction = (actionId) => {
    // В прототипе просто логируем действие, чтобы можно было проверить клики в консоли.
    // В реальном приложении сюда подключится навигация/мутирующие операции.
    // eslint-disable-next-line no-console
    console.log('task nav action:', actionId, 'for task', id)
  }

  const handleOfferTaskToExecutor = () => {
    if (!selectedResponse) return
    const canOfferDespiteMissingContract =
      selectedResponse.status === 'Отсутствует договор' && selectedResponseDocStatus === 'signed'
    if (selectedResponse.status === 'Отсутствует договор' && !canOfferDespiteMissingContract) return
    Modal.confirm({
      title: 'Предложить задание',
      width: 480,
      content: (
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Text>
            Отправим исполнителю предложение по заданию. Он получит уведомление и сможет принять или отклонить.
          </Text>
          <div style={{ padding: 12, border: '1px solid #f0f0f0', borderRadius: 10 }}>
            <Text type="secondary" style={{ display: 'block', marginBottom: 4 }}>
              Исполнитель
            </Text>
            <Text strong>{selectedResponse.name}</Text>
          </div>
          <Text type="secondary">
            После принятия задания статус сменится на «В работе».
          </Text>
        </Space>
      ),
      okText: 'Предложить задание',
      cancelText: 'Отмена',
      okButtonProps: {
        type: 'primary',
        style: {
          backgroundColor: '#722ED1',
          borderColor: '#722ED1',
        },
      },
      onOk: () => {
        setOfferedResponseId(selectedResponse.id)
        setOfferAccepted(false)
        setTimeout(() => {
          setOfferAccepted(true)
          setTaskStatus('in_progress')
        }, 10000)
      },
    })
  }

  const contextualTags = (() => {
    const tags = []
    const hasEmployeePending = Object.values(docStatusByExecutor).includes('waiting_employee')

    if (taskStatus === 'done') {
      (data.requiredActions ?? []).forEach((a) => {
        if (a.type === 'tag') tags.push(a.label)
      })
    }
    if (
      taskStatus === 'proposed' &&
      data.executorState === EXECUTOR_STATE.HAS_RESPONSES &&
      !hasEmployeePending
    ) {
      tags.push('Выберите исполнителя')
    }
    if (hasEmployeePending) {
      tags.push('Требуются действия')
    }
    return tags
  })()

  const isExecutorAssigned = data.executorState === EXECUTOR_STATE.SELECTED && data.executor

  const onTabChange = (key) => {
    setActiveTab(key)
    if (key !== 'responses') setSelectedResponseId(null)
  }

  const handleSendComment = () => {
    const trimmed = commentText.trim()
    if (!trimmed) return
    const now = new Date()
    const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`
    const newComment = {
      id: `c${Date.now()}`,
      author: 'Евгений Солнцев',
      initials: 'ЕС',
      date: dateStr,
      edited: false,
      text: trimmed,
    }
    setAnimatingId(newComment.id)
    setComments((prev) => [newComment, ...prev])
    setCommentText('')
    setTimeout(() => setAnimatingId(null), 300)
  }

  const tabItems = [
    { key: 'details', label: 'Детали задачи' },
    { key: 'responses', label: `Отклики (${data.responsesCount})` },
    { key: 'comments', label: `Комментарии (${data.commentsCount})` },
    { key: 'history', label: 'История' },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={240}
        className="tasks-sider"
        style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}
      >
        <div className="tasks-sider__logo">Тест-платформа</div>
        <Menu
          mode="inline"
          selectedKeys={['tasks']}
          items={menuItems}
          className="tasks-sider__menu"
          style={{ borderRight: 0 }}
        />
        <div className="tasks-sider__bottom">
          <div className="tasks-sider__user">
            <div className="tasks-sider__avatar">ЕС</div>
            <Text className="tasks-sider__user-name">Солнцев Евгений</Text>
          </div>
          <Button type="text" icon={<BellOutlined />} className="tasks-sider__notify">
            Уведомления
          </Button>
        </div>
      </Sider>
      <Layout>
        <Content className="tasks-content-wrap task-detail-content">
          <div className="tasks-content-inner task-detail-inner">
            {/* Шапка: строка 1 — Назад слева, кнопка копирования справа; строка 2 — Статус над заголовком, стоимость и услуги справа */}
            <div className="task-detail-header">
              <div className="task-detail-header__row1">
                <Button
                  type="text"
                  icon={<ArrowLeftOutlined />}
                  onClick={() =>
                    navigate('/tasks', {
                      state: {
                        fromDetail: {
                          taskId: Number(id),
                          contextualTags,
                        },
                      },
                    })
                  }
                  className="task-detail-back"
                >
                  Назад
                </Button>
                <Button type="default" icon={<CopyOutlined />} title="Копировать ссылку" className="task-detail-copy" />
              </div>
              <div className="task-detail-header__row2">
                <div className="task-detail-header__left">
                  <div className="task-detail-status-row">
                    <Tag className="task-detail-status-tag">
                      {STATUS_LABELS[taskStatus] ?? data.statusLabel}
                    </Tag>
                    {contextualTags.map((label, i) => (
                      <Tag key={i} className="task-detail-contextual-tag">{label}</Tag>
                    ))}
                  </div>
                  <Title level={3} className="task-detail-title">
                    {data.title}
                  </Title>
                  {data.onMarketplace && (
                    <div className="task-detail-marketplace">
                      <EyeOutlined />
                      <Text type="secondary">Задание доступно на бирже заданий</Text>
                    </div>
                  )}
                </div>
                <div className="task-detail-header__right">
                  <div className="task-detail-price">{data.totalPrice}</div>
                  <div className="task-detail-services-count">{data.servicesCount}</div>
                </div>
              </div>
              <Space className="task-detail-header__actions">
                {primaryAction && (
                  <Button type="primary" onClick={() => handleNavAction(primaryAction.id)}>
                    {primaryAction.label}
                  </Button>
                )}
                {secondaryActions.map((action) => (
                  <Button key={action.id} onClick={() => handleNavAction(action.id)}>
                    {action.label}
                  </Button>
                ))}
                {moreActions.length > 0 && (
                  <Dropdown
                    menu={{
                      items: moreActions.map((action) => ({
                        key: action.id,
                        label: action.label,
                        onClick: () => handleNavAction(action.id),
                      })),
                    }}
                    trigger={['click']}
                    placement="bottomRight"
                  >
                    <Button icon={<MoreOutlined />} />
                  </Dropdown>
                )}
                <Button icon={<LinkOutlined />} />
              </Space>
            </div>

            <Tabs
              activeKey={activeTab}
              onChange={onTabChange}
              className="task-detail-tabs"
              items={tabItems.map((item) => ({
                key: item.key,
                label: item.label,
              }))}
            />

            {activeTab === 'details' && (
              <div className="task-detail-body">
                <div className="task-detail-grid">
                  <div className="task-detail-main">
                    <Card className="task-detail-card task-detail-card-grey" size="small">
                      <Space direction="vertical" size={16} style={{ width: '100%' }}>
                        <Text strong className="task-detail-card-title">
                          Описание
                        </Text>
                        <Text className="task-detail-description">{data.description}</Text>
                      </Space>
                    </Card>

                    <Card className="task-detail-card task-detail-card-grey" size="small">
                      <div className="task-detail-when-where">
                        <div className="task-detail-when-where__item">
                          <Text strong className="task-detail-card-title">
                            Когда
                          </Text>
                          <div>
                            <Text>{data.when}</Text>
                          </div>
                        </div>
                        <div className="task-detail-when-where__item">
                          <Text strong className="task-detail-card-title">
                            Где
                          </Text>
                          <div>
                            <Text>{data.where}</Text>
                          </div>
                          <Button type="link" size="small" style={{ padding: 0, height: 'auto' }}>
                            На карте
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="task-detail-card task-detail-card-grey" size="small">
                      <Space direction="vertical" size={16} style={{ width: '100%' }}>
                        <Text strong className="task-detail-card-title">
                          Услуги
                        </Text>
                        <div className="task-detail-services">
                          {data.services.map((s, i) => (
                            <div key={i} className="task-detail-service-item">
                              <div className="task-detail-service-content">
                                <Text strong>{s.name}</Text>
                                <Text type="secondary">{s.desc}</Text>
                                <div className="task-detail-service-price">
                                  <Text type="secondary">{s.pricePerUnit}</Text>
                                  <Text strong>{s.total}</Text>
                                </div>
                              </div>
                              <div className="task-detail-service-num">{s.num}</div>
                            </div>
                          ))}
                        </div>
                      </Space>
                    </Card>
                  </div>
                  <div className="task-detail-sidebar">
                    {responsesList.length > 0 && !isExecutorAssigned ? (
                      <Card className="task-detail-card task-detail-card-executor task-detail-card-executor--searching" size="small">
                        <div className="task-detail-executor-row">
                          <Avatar
                            size={32}
                            icon={<UsergroupAddOutlined />}
                            className="task-detail-executor-avatar--yellow"
                            style={{ borderRadius: 6 }}
                          />
                          <div className="task-detail-executor-info">
                            <Text className="task-detail-executor-name">Ищем исполнителей…</Text>
                            <Text type="secondary">{responsesList.length} откликов</Text>
                          </div>
                        </div>
                      </Card>
                    ) : (
                      <Card className="task-detail-card task-detail-card-executor" size="small">
                        <Space direction="vertical" size={12} style={{ width: '100%' }}>
                          <Text strong>Исполнитель</Text>
                          <div className="task-detail-executor-row">
                            <Avatar size={32} style={{ borderRadius: 6 }}>
                              {data.executor.initials}
                            </Avatar>
                            <div className="task-detail-executor-info">
                              <Text className="task-detail-executor-name">{data.executor.name}</Text>
                              <Text type="secondary">{data.executor.phone}</Text>
                            </div>
                          </div>
                        </Space>
                      </Card>
                    )}

                    <Card className="task-detail-card" size="small">
                      <div className="task-detail-doc-row">
                        <Avatar size={32} icon={<FileTextOutlined />} style={{ borderRadius: 6, background: '#f5f5f5' }} />
                        <Text>Печатная форма задания №1298</Text>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'responses' && (
              <div className="task-detail-body">
                <div className="task-detail-responses-header">
                  <Text strong className="task-detail-responses-title">
                    Предложите задание исполнителю
                  </Text>
                  <Text type="secondary" className="task-detail-responses-subtitle-text">
                    Поиск идёт 1 день
                  </Text>
                </div>

                {responsesList.length === 0 ? (
                  <Card className="task-detail-responses-empty">
                    <div className="task-detail-responses-empty-inner">
                      <Text type="secondary">Пока нет откликов. Отклики появятся здесь, когда исполнители откликнутся на задание.</Text>
                    </div>
                  </Card>
                ) : (
                  <div className="task-detail-responses-container">
                    <div className="task-detail-responses-left">
                      {responsesList.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          className={`task-detail-response-row ${selectedResponseId === r.id ? 'task-detail-response-row--selected' : ''}`}
                          onClick={() => setSelectedResponseId(selectedResponseId === r.id ? null : r.id)}
                        >
                          <Avatar size={32} style={{ borderRadius: 6 }} className="task-detail-response-avatar">
                            {r.initials}
                          </Avatar>
                          <div className="task-detail-response-info">
                            <Text className="task-detail-response-name">{r.name}</Text>
                            <Text type="secondary" className="task-detail-response-subtitle-text">{r.subtitle}</Text>
                          </div>
                        </button>
                      ))}
                    </div>

                    {selectedResponse && (
                      <div className="task-detail-responses-right">
                        {offeredResponseId === selectedResponse.id && (
                          <div style={{ marginBottom: 16 }}>
                            <Alert
                              type={offerAccepted ? 'success' : 'info'}
                              message={
                                offerAccepted
                                  ? 'Исполнитель принял задание.'
                                  : 'Предложили задание. Ждем ответ исполнителя…'
                              }
                              showIcon
                            />
                          </div>
                        )}
                        <div className="task-detail-responses-right-header">
                          <Avatar size={32} style={{ borderRadius: 6 }}>
                            {selectedResponse.initials}
                          </Avatar>
                          <div className="task-detail-response-info">
                            <Text strong style={{ fontSize: 16 }}>{selectedResponse.name}</Text>
                            <Text type="secondary">{selectedResponse.phone}</Text>
                          </div>
                          <Button size="small" className="task-detail-response-profile">
                            К профилю <ArrowRightOutlined />
                          </Button>
                        </div>

                        {selectedResponse.status === 'Отсутствует договор' && selectedResponseDocStatus === 'initial' && (
                          <div style={{ margin: '12px 0 16px' }}>
                            <Alert
                              type="warning"
                              showIcon
                              message={
                                <Space direction="vertical" size={8} style={{ width: '100%' }}>
                                  <Text>
                                    Чтобы предложить задание исполнителю, потребуется оформить документы.
                                  </Text>
                                  <Button
                                    type="primary"
                                    size="small"
                                    onClick={() => {
                                      navigate(`/task/${id}/create-document/${selectedResponse.id}`, {
                                        state: {
                                          fromTask: {
                                            activeTab,
                                            selectedResponseId,
                                            taskStatus,
                                            docStatusByExecutor,
                                            offeredResponseId,
                                            offerAccepted,
                                            scrollY: window.scrollY,
                                          },
                                        },
                                      })
                                    }}
                                  >
                                    Создать документ
                                  </Button>
                                </Space>
                              }
                            />
                          </div>
                        )}
                        {selectedResponse.status === 'Отсутствует договор' && selectedResponseDocStatus === 'waiting_executor' && (
                          <div style={{ margin: '12px 0 16px' }}>
                            <Alert
                              type="info"
                              showIcon
                              message="Документы в процессе оформления. Ждем подпись исполнителя."
                            />
                          </div>
                        )}
                        {selectedResponse.status === 'Отсутствует договор' && selectedResponseDocStatus === 'waiting_employee' && (
                          <div style={{ margin: '12px 0 16px' }}>
                            <Alert
                              type="info"
                              showIcon
                              style={{ background: '#f9f0ff', borderColor: '#d3adf7' }}
                              message={
                                <Space direction="vertical" size={8} style={{ width: '100%' }}>
                                  <Text>
                                    Документы в процессе оформления. Требуется ваша подпись.
                                  </Text>
                                  <Button
                                    type="primary"
                                    size="small"
                                    onClick={() =>
                                      navigate(`/task/${id}/sign-document/${selectedResponse.id}`, {
                                        state: {
                                          fromTask: {
                                            activeTab,
                                            selectedResponseId,
                                            taskStatus,
                                            docStatusByExecutor,
                                            offeredResponseId,
                                            offerAccepted,
                                            scrollY: window.scrollY,
                                          },
                                        },
                                      })
                                    }
                                  >
                                    Подписать
                                  </Button>
                                </Space>
                              }
                            />
                          </div>
                        )}

                        <div className="task-detail-responses-attrs">
                          <div className="task-detail-responses-attr-row">
                            <Text type="secondary" className="task-detail-responses-attr-label">Статус</Text>
                            <div className="task-detail-responses-attr-value">
                              <Tag color={displayStatus.color}>{displayStatus.label}</Tag>
                            </div>
                          </div>
                          <div className="task-detail-responses-attr-row">
                            <Text type="secondary" className="task-detail-responses-attr-label">Тип занятости</Text>
                            <Text className="task-detail-responses-attr-value">{selectedResponse.employment}</Text>
                          </div>
                          <div className="task-detail-responses-attr-row">
                            <Text type="secondary" className="task-detail-responses-attr-label">Гражданство</Text>
                            <Text className="task-detail-responses-attr-value">{selectedResponse.citizenship}</Text>
                          </div>
                          <div className="task-detail-responses-attr-row">
                            <Text type="secondary" className="task-detail-responses-attr-label">На платформе</Text>
                            <Text className="task-detail-responses-attr-value">{selectedResponse.onPlatformSince}</Text>
                          </div>
                          {selectedResponse.cooperation && (
                            <div className="task-detail-responses-attr-row">
                              <Text type="secondary" className="task-detail-responses-attr-label">Вы сотрудничали</Text>
                              <Text type="secondary" className="task-detail-responses-attr-value">{selectedResponse.cooperation}</Text>
                            </div>
                          )}
                          <div className="task-detail-responses-attr-row">
                            <Text type="secondary" className="task-detail-responses-attr-label">Всего выполнил</Text>
                            <Text className="task-detail-responses-attr-value">{selectedResponse.totalCompleted}</Text>
                          </div>
                          {selectedResponse.categories?.length > 0 && (
                            <div className="task-detail-responses-attr-row">
                              <Text type="secondary" className="task-detail-responses-attr-label">Категории услуг</Text>
                              <div className="task-detail-responses-attr-value">
                                {selectedResponse.categories.map((cat, i) => (
                                  <Tag key={i}>{cat}</Tag>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {!shouldHideOfferButton && (
                          <div className="task-detail-response-submit-wrap">
                            <Button
                              type="primary"
                              className="task-detail-response-submit"
                              onClick={handleOfferTaskToExecutor}
                              disabled={selectedResponse.status === 'Отсутствует договор' && selectedResponseDocStatus !== 'signed'}
                            >
                              Предложить задание
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <Modal
              open={isCreateDocModalOpen}
              onCancel={() => setIsCreateDocModalOpen(false)}
              footer={null}
              width={720}
              title="Создание документа"
            >
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <div className="task-detail-doc-cards" style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 2fr)' }}>
                  <Card size="small">
                    <Space direction="vertical" size={12} style={{ width: '100%' }}>
                      <Text strong>Исполнитель</Text>
                      {docModalExecutor && (
                        <div className="task-detail-executor-row">
                          <Avatar size={32} style={{ borderRadius: 6 }}>
                            {docModalExecutor.initials}
                          </Avatar>
                          <div className="task-detail-executor-info">
                            <Text className="task-detail-executor-name">{docModalExecutor.name}</Text>
                            <Text type="secondary">{docModalExecutor.phone}</Text>
                          </div>
                        </div>
                      )}
                    </Space>
                  </Card>
                  <Card size="small">
                    <Space direction="vertical" size={12} style={{ width: '100%' }}>
                      <Text strong>Выберите параметры документа</Text>
                      <Segmented
                        size="small"
                        value={docSourceMode}
                        onChange={(val) => setDocSourceMode(val)}
                        options={[
                          { label: 'По шаблону', value: 'template' },
                          { label: 'Из файла', value: 'file' },
                        ]}
                      />
                      <Form layout="vertical" style={{ marginTop: 8 }}>
                        {docSourceMode === 'template' && (
                          <>
                            <Form.Item label="Тип документа">
                              <Select
                                placeholder="Выберите тип документа"
                                options={[
                                  { value: 'contract', label: 'Договор' },
                                  { value: 'act', label: 'Акт' },
                                ]}
                              />
                            </Form.Item>
                            <Form.Item label="Срок действия">
                              <Input placeholder="Например, 1 год" />
                            </Form.Item>
                          </>
                        )}
                        {docSourceMode === 'file' && (
                          <>
                            <Form.Item label="Загрузите файл документа">
                              <Button icon={<UploadOutlined />}>Выбрать файл</Button>
                            </Form.Item>
                            <Form.Item label="Комментарий">
                              <Input.TextArea rows={3} placeholder="Добавьте комментарий при необходимости" />
                            </Form.Item>
                          </>
                        )}
                      </Form>
                    </Space>
                  </Card>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                  <Button
                    type="primary"
                    onClick={() => {
                      if (!docModalExecutor) return
                      const executorId = docModalExecutor.id
                      setIsCreateDocModalOpen(false)
                      setDocStatusByExecutor((prev) => ({
                        ...prev,
                        [executorId]: 'waiting_executor',
                      }))
                      setTimeout(() => {
                        setDocStatusByExecutor((prev) => ({
                          ...prev,
                          [executorId]: 'waiting_employee',
                        }))
                      }, 5000)
                    }}
                  >
                    Создать документ
                  </Button>
                </div>
              </Space>
            </Modal>

            {activeTab === 'comments' && (
              <div className="task-detail-body task-detail-comments-body">
                <div className="task-comments-input-block">
                  <div className="task-comments-input-row">
                    <Avatar size={32} style={{ borderRadius: 6, background: '#B37FEB', flexShrink: 0 }}>
                      ЕС
                    </Avatar>
                    <div className="task-comments-input-area">
                      <Input.TextArea
                        placeholder="Оставьте комментарий об исполнителе"
                        autoSize={{ minRows: 1, maxRows: 4 }}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onPressEnter={(e) => {
                          if (!e.shiftKey) {
                            e.preventDefault()
                            handleSendComment()
                          }
                        }}
                        className="task-comments-textarea"
                      />
                      <Button
                        type="primary"
                        icon={<SendOutlined />}
                        onClick={handleSendComment}
                        disabled={!commentText.trim()}
                        className="task-comments-send-btn"
                      />
                    </div>
                  </div>
                </div>

                <div className="task-comments-feed">
                  <Title level={5} style={{ margin: 0 }}>Все комментарии</Title>
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className={`task-comments-card${animatingId === c.id ? ' task-comments-card--entering' : ''}`}
                    >
                      <div className="task-comments-card-inner">
                        <div className="task-comments-avatar-wrap">
                          <Avatar size={32} style={{ borderRadius: 6, background: '#B37FEB', flexShrink: 0 }}>
                            {c.initials}
                          </Avatar>
                        </div>
                        <div className="task-comments-content">
                          <div className="task-comments-meta">
                            <Text strong className="task-comments-author">{c.author}</Text>
                            <Text type="secondary" className="task-comments-date">
                              {c.date}{c.edited ? ' отредактировано' : ''}
                            </Text>
                          </div>
                          <Text className="task-comments-text">{c.text}</Text>
                        </div>
                        <div className="task-comments-actions">
                          <Button type="text" size="small" icon={<MoreOutlined />} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'history' && (() => {
              const historyEvents = buildHistoryEvents(data.status, task?.executor)
              return (
                <div className="task-detail-body task-detail-history-body">
                  <Title level={5} style={{ margin: 0 }}>История</Title>
                  <div className="task-history-timeline">
                    {historyEvents.map((evt, i) => {
                      const isLast = i === historyEvents.length - 1
                      return (
                        <div key={i} className="task-history-item">
                          <div className="task-history-tail-wrap">
                            {i > 0 && <div className="task-history-tail task-history-tail--top" />}
                            <Avatar
                              size={24}
                              style={{ borderRadius: 4, background: evt.actor.color, fontSize: 12, flexShrink: 0 }}
                            >
                              {evt.actor.initials}
                            </Avatar>
                            {!isLast && <div className="task-history-tail task-history-tail--bottom" />}
                          </div>
                          <div className={`task-history-children${isLast ? ' task-history-children--last' : ''}`}>
                            <Text className="task-history-text">{evt.text}</Text>
                            <Text type="secondary" className="task-history-date">{evt.date}</Text>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })()}
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
