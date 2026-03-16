import React, { useMemo, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Layout,
  Menu,
  Typography,
  Button,
  Input,
  Select,
  Segmented,
  Table,
  Tag,
  Space,
  Avatar,
} from 'antd'
import {
  SearchOutlined,
  FilterOutlined,
  FileTextOutlined,
  CreditCardOutlined,
  BellOutlined,
  MoreOutlined,
  UserOutlined,
  DownOutlined,
  ClockCircleOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InboxOutlined,
} from '@ant-design/icons'
import {
  TASKS_DATA,
  STATUS_LABELS,
  EXECUTOR_STATE,
  PAGE_SIZE,
  getUniqueExecutors,
  getCountByStatus,
} from '../data/tasksData'
import './TasksTable.css'
import './TasksPageLayout.css'

const { Sider, Content } = Layout
const { Title, Text } = Typography

/* Цвета и иконки статусов по макету */
const STATUS_CONFIG = {
  draft: { color: 'default', icon: ClockCircleOutlined },
  in_progress: { color: 'processing', icon: SyncOutlined },
  done: { color: 'success', icon: CheckCircleOutlined },
  problems: { color: 'warning', icon: ExclamationCircleOutlined },
  archive: { color: 'default', icon: InboxOutlined },
}

const menuItems = [
  { key: 'general', label: 'Общее' },
  { key: 'invitations', label: 'Приглашения' },
  { key: 'executors', label: 'Исполнители' },
  { key: 'tasks', label: 'Задания' },
  { key: 'contracts', label: 'Договоры' },
  { key: 'handbooks', label: 'Справочники' },
  { key: 'help', label: 'Помощь' },
]

export default function TasksPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const fromDetail = location.state?.fromDetail
  const [searchQuery, setSearchQuery] = useState('')
  const [statusSelect, setStatusSelect] = useState('')
  const [executorSelect, setExecutorSelect] = useState('')
  const [tabFilter, setTabFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const executors = useMemo(() => getUniqueExecutors(TASKS_DATA), [])
  const counts = useMemo(() => getCountByStatus(TASKS_DATA), [])

  const filteredData = useMemo(() => {
    let list = TASKS_DATA.filter((t) => {
      const matchSearch =
        !searchQuery ||
        [t.title, t.meta, t.executor].some(
          (v) => v && String(v).toLowerCase().includes(searchQuery.toLowerCase())
        )
      const matchStatus = !statusSelect || t.status === statusSelect
      const matchExecutor = !executorSelect || t.executor === executorSelect
      const matchTab =
        tabFilter === 'all' ||
        t.status === tabFilter ||
        (tabFilter === 'proposed' && t.status === 'in_progress')
      return matchSearch && matchStatus && matchExecutor && matchTab
    })
    return list
  }, [searchQuery, statusSelect, executorSelect, tabFilter])

  const visibleData = useMemo(
    () => filteredData.slice(0, visibleCount),
    [filteredData, visibleCount]
  )
  const hasMore = visibleCount < filteredData.length

  const resetFilters = () => {
    setSearchQuery('')
    setStatusSelect('')
    setExecutorSelect('')
    setTabFilter('all')
    setVisibleCount(PAGE_SIZE)
  }

  const loadMore = () => setVisibleCount((c) => c + PAGE_SIZE)

  const handleActionClick = (taskId, actionLabel) => {
    console.log('Action click', taskId, actionLabel)
  }

  function getBottomPanelState(record) {
    const { status, executorState, requiredActions = [] } = record
    if (status === 'in_progress' && executorState === EXECUTOR_STATE.HAS_RESPONSES) return 'predlozheno-choose'
    if (status === 'in_progress' && record.dataWarn) return 'in-progress-warn'
    if (status === 'in_progress' && record.dataCritical) return 'in-progress-critical'
    if (status === 'done') {
      if (requiredActions.some((a) => a.type === 'tag' && a.label === 'Акт не создан')) return 'done-akt-not-signed'
      const hasNeOplacheno = requiredActions.some((a) => a.type === 'tag' && a.label === 'Не оплачено')
      const hasAct = requiredActions.some((a) => a.label && String(a.label).startsWith('Акт №'))
      if (hasAct && hasNeOplacheno) return 'done-ne-oplacheno'
      if (hasAct && !hasNeOplacheno) return 'done-akt-ok'
    }
    return 'default'
  }

  const columns = [
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      className: 'tasks-table-col-status',
      render: (status) => {
        const config = STATUS_CONFIG[status] ?? { color: 'default', icon: ClockCircleOutlined }
        const Icon = config.icon
        return (
          <div className="task-cell-status task-cell-status-component">
            <Tag className="task-tag-status task-tag-status-with-icon" color={config.color}>
              <Icon className="task-tag-status-icon" />
              <span className="task-tag-status-text">{STATUS_LABELS[status] ?? status}</span>
            </Tag>
          </div>
        )
      },
    },
    {
      title: 'Задание',
      dataIndex: 'title',
      key: 'title',
      className: 'tasks-table-col-content',
      render: (_, record) => {
        const { status, executorState, requiredActions = [] } = record
        const isProposedWithResponses = status === 'in_progress' && executorState === EXECUTOR_STATE.HAS_RESPONSES
        const bottomPanelState = getBottomPanelState(record)

        const contextual = []
        const fromDetailTags = fromDetail?.taskId === record.id ? fromDetail.contextualTags ?? [] : []

        if (status === 'done') {
          requiredActions.forEach((a, i) => {
            if (a.type === 'tag' && (a.label === 'Акт не создан' || a.label === 'Не оплачено')) {
              contextual.push(
                <Tag key={`tag-${i}`} className="task-tag-contextual task-tag-contextual-yellow">
                  {a.label}
                </Tag>
              )
            } else if ((a.icon === 'file' || a.icon === 'act') && a.label && a.label.startsWith('Акт №')) {
              contextual.push(
                <Button
                  key={`act-${i}`}
                  type="dashed"
                  size="small"
                  icon={<FileTextOutlined />}
                  onClick={() => handleActionClick(record.id, a.label)}
                  className="task-cell-act-btn"
                >
                  {a.label}
                </Button>
              )
            }
          })
        }
        if (fromDetailTags.length > 0) {
          fromDetailTags.forEach((label, i) => {
            contextual.push(
              <Tag key={`from-detail-${i}`} className="task-tag-contextual task-tag-contextual-yellow">
                {label}
              </Tag>
            )
          })
        } else if (isProposedWithResponses) {
          contextual.push(
            <Tag key="choose-exec" className="task-tag-contextual task-tag-contextual-yellow">
              Выберите исполнителя
            </Tag>
          )
        }

        return (
          <div className="task-cell-content task-cell-content-component">
            <div className="task-cell-content-block">
              <div className="task-cell-meta">{record.meta}</div>
              <button
                type="button"
                className="task-cell-title task-cell-title-link"
                onClick={() => navigate(`/task/${record.id}`)}
              >
                {record.title}
              </button>
            </div>
            <div className={`task-cell-bottom-panel task-cell-bottom-panel--${bottomPanelState}`}>
              <Tag className="task-tag-basic task-tag-bordered">{record.price}</Tag>
              <Tag className="task-tag-basic task-tag-bordered">{record.dateRange}</Tag>
              {contextual}
            </div>
          </div>
        )
      },
    },
    {
      title: '',
      key: 'userActions',
      width: 320,
      className: 'tasks-table-col-user-actions',
      render: (_, record) => {
        const state = record.executorState ?? EXECUTOR_STATE.NONE
        const name = record.executor
        const initials = name
          ? name.split(/\s+/).map((s) => s[0]).join('').slice(0, 2).toUpperCase()
          : null
        const phone = record.phone
        const stateLabels = {
          [EXECUTOR_STATE.NONE]: 'Нет исполнителя',
          [EXECUTOR_STATE.HAS_RESPONSES]: 'Есть отклики',
          [EXECUTOR_STATE.PENDING]: 'Исполнитель выбран, ждём ответа',
          [EXECUTOR_STATE.SELECTED]: name ?? 'Исполнитель выбран',
        }
        const stateLabel = stateLabels[state] ?? stateLabels[EXECUTOR_STATE.NONE]
        const isResponses = state === EXECUTOR_STATE.HAS_RESPONSES

        return (
          <div className="task-cell-user-actions">
            <div className={`task-cell-user task-cell-user--${state}`}>
              <Avatar
                size={32}
                icon={!initials && <UserOutlined />}
                className={`task-cell-executor-avatar ${isResponses ? 'task-cell-executor-avatar--responses' : ''}`}
              >
                {initials}
              </Avatar>
              <div className="task-cell-executor-text">
                <span className="task-cell-executor-name">
                  {state === EXECUTOR_STATE.SELECTED && name ? name : stateLabel}
                </span>
                {phone && state === EXECUTOR_STATE.SELECTED && (
                  <span className="task-cell-executor-phone">{phone}</span>
                )}
              </div>
            </div>
            <div className="task-cell-actions-cell">
              <Button
                type="text"
                size="small"
                icon={<MoreOutlined />}
                aria-label="Действия"
                onClick={() => console.log('Actions menu', record.id)}
              />
            </div>
          </div>
        )
      },
    },
  ]

  const tabSegments = useMemo(
    () => [
      { label: 'Все', value: 'all' },
      { label: `Требуются действия (${counts.draft ?? 0})`, value: 'draft' },
      { label: 'Предложено (5)', value: 'proposed' },
      { label: `Проблемы (${counts.problems ?? 0})`, value: 'problems' },
      { label: `В процессе (${counts.in_progress ?? 0})`, value: 'in_progress' },
    ],
    [counts]
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={240}
        className="tasks-sider"
        style={{
          background: '#fff',
          borderRight: '1px solid #f0f0f0',
        }}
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
        <Content className="tasks-content-wrap">
          <div className="tasks-content-inner">
            <div className="tasks-page-header">
              <Title level={3} style={{ margin: 0 }}>
                Задания
              </Title>
              <Button type="primary" size="large" href="create.html">
                Создать <DownOutlined />
              </Button>
            </div>

            <div className="tasks-filters">
              <div className="tasks-filters-row tasks-filters-row-1">
                <Input
                  placeholder="Поиск по заданиям, описанию и услугам"
                  prefix={<SearchOutlined />}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-filter-search"
                  allowClear
                />
                <Select
                  placeholder="Статусы заданий"
                  value={statusSelect || undefined}
                  onChange={(v) => {
                    setStatusSelect(v ?? '')
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-filter-select"
                  allowClear
                  options={Object.entries(STATUS_LABELS).map(([value, label]) => ({
                    value,
                    label,
                  }))}
                />
                <Select
                  placeholder="Исполнитель"
                  value={executorSelect || undefined}
                  onChange={(v) => {
                    setExecutorSelect(v ?? '')
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-filter-select"
                  allowClear
                  options={executors.map((e) => ({ value: e, label: e }))}
                />
                <Button icon={<FilterOutlined />} className="tasks-filter-filter-btn" />
              </div>
              <div className="tasks-filters-row tasks-filters-row-2">
                <Segmented
                  options={tabSegments}
                  value={tabFilter}
                  onChange={(v) => {
                    setTabFilter(v)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-filter-segmented"
                />
                <div className="tasks-filter-meta">
                  <Text type="secondary">Всего {filteredData.length}</Text>
                  <Button type="link" size="small" onClick={resetFilters} className="tasks-filter-reset">
                    Сбросить
                  </Button>
                </div>
              </div>
            </div>

            <Table
              className="tasks-page-table"
              columns={columns}
              dataSource={visibleData}
              rowKey="id"
              rowClassName={(record) => `tasks-table-row tasks-table-row--${record.status}`}
              pagination={false}
              style={{ marginTop: 16, background: '#fff' }}
            />

            {hasMore && (
              <div style={{ marginTop: 16, textAlign: 'center' }}>
                <Button onClick={loadMore}>Загрузить ещё</Button>
              </div>
            )}
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
