import React, { useState } from 'react'
import {
  Layout,
  Menu,
  Typography,
  Card,
  Space,
  Avatar,
  Button,
  Form,
  Input,
  Select,
  Segmented,
} from 'antd'
import {
  ArrowLeftOutlined,
  UploadOutlined,
  BellOutlined,
  FilePdfOutlined,
} from '@ant-design/icons'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { TASKS_DATA } from '../data/tasksData'
import './TasksPageLayout.css'
import './TaskDetailPage.css'
import './CreateDocumentPage.css'

const { Sider, Content } = Layout
const { Title, Text } = Typography

const menuItems = [
  { key: 'general', label: 'Общее' },
  { key: 'invitations', label: 'Приглашения' },
  { key: 'tasks', label: 'Задания' },
  { key: 'executors', label: 'Исполнители' },
  { key: 'contracts', label: 'Документы' },
  { key: 'handbooks', label: 'Справочники' },
  { key: 'help', label: 'Помощь' },
]

const DETAIL_RESPONSES = [
  { id: 'r1', name: 'Константин Дятлов', initials: 'КД', phone: '+7 916 111-22-33' },
  { id: 'r2', name: 'Владимир Тюленев', initials: 'ВТ', phone: '+7 916 342-56-78' },
  { id: 'r3', name: 'Анна Ильина', initials: 'АИ', phone: '+7 916 333-44-55' },
  { id: 'r4', name: 'Роман Смирнов', initials: 'РС', phone: '+7 916 444-55-66' },
  { id: 'r5', name: 'Елена Петрова', initials: 'ЕП', phone: '+7 916 555-66-77' },
  { id: 'r6', name: 'Дмитрий Ковалев', initials: 'ДК', phone: '+7 916 666-77-88' },
]

export default function CreateDocumentPage() {
  const navigate = useNavigate()
  const { id, executorId } = useParams()
  const location = useLocation()
  const fromTask = location.state?.fromTask
  const [mode, setMode] = useState('file')
  const [hasUploadedFile] = useState(true)

  const task = TASKS_DATA.find((t) => String(t.id) === id)
  const executor = DETAIL_RESPONSES.find((r) => r.id === executorId) ?? DETAIL_RESPONSES[1]

  const handleSubmit = () => {
    const updatedFromTask = {
      ...(fromTask ?? {}),
      activeTab: 'responses',
      selectedResponseId: executorId,
      docStatusByExecutor: {
        ...(fromTask?.docStatusByExecutor ?? {}),
        [executorId]: 'waiting_employee',
      },
      scrollY: 0,
    }
    navigate(`/task/${id}`, { state: { fromTask: updatedFromTask } })
  }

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
        <Content className="create-doc-content">
          <div className="create-doc-main">
            {/* Шапка */}
            <div className="create-doc-header">
              <Button
                type="text"
                icon={<ArrowLeftOutlined />}
                onClick={() => {
                  if (fromTask) {
                    navigate(`/task/${id}`, { state: { fromTask } })
                  } else {
                    navigate(-1)
                  }
                }}
                className="task-detail-back"
              >
                Назад
              </Button>
              <Title level={3} className="create-doc-title">
                Создание документа
              </Title>
              {task && (
                <Text type="secondary" className="create-doc-subtitle">
                  Для задания «{task.title}»
                </Text>
              )}
            </div>

            {/* Карточки формы */}
            <div className="create-doc-cards">
              {/* Карточка: исполнитель */}
              <Card size="small" className="create-doc-card">
                <div className="create-doc-card-head">
                  <Text strong>Исполнитель</Text>
                </div>
                <div className="task-detail-executor-row">
                  <Avatar size={32} style={{ borderRadius: 6, background: '#722ED1', color: '#fff' }}>
                    {executor.initials}
                  </Avatar>
                  <div className="task-detail-executor-info">
                    <Text className="task-detail-executor-name">{executor.name}</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>{executor.phone}</Text>
                  </div>
                </div>
              </Card>

              {/* Карточка: параметры документа */}
              <Card size="small" className="create-doc-card">
                <div className="create-doc-card-head">
                  <Text strong>Выберите параметры документа</Text>
                </div>

                <Segmented
                  value={mode}
                  onChange={(val) => setMode(val)}
                  options={[
                    { label: 'По шаблону', value: 'template' },
                    { label: 'Из файла', value: 'file' },
                  ]}
                  style={{ marginBottom: 20 }}
                />

                <Form layout="vertical">
                  {mode === 'template' && (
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
                      <Form.Item label="Срок действия" style={{ marginBottom: 0 }}>
                        <Input placeholder="Например, 1 год" />
                      </Form.Item>
                    </>
                  )}

                  {mode === 'file' && (
                    <>
                      <Form.Item label="Загрузите файл документа">
                        {hasUploadedFile ? (
                          <div className="create-doc-file-row">
                            <Space align="center" size={10}>
                              <div className="create-doc-file-icon">
                                <FilePdfOutlined style={{ color: '#ff4d4f', fontSize: 16 }} />
                              </div>
                              <Space direction="vertical" size={0}>
                                <Text style={{ fontSize: 14 }}>Договор_исполнителя_№123.pdf</Text>
                                <Text type="secondary" style={{ fontSize: 12 }}>1,2 МБ · PDF</Text>
                              </Space>
                            </Space>
                            <Button type="link" size="small" style={{ paddingRight: 0 }}>
                              Заменить файл
                            </Button>
                          </div>
                        ) : (
                          <Button icon={<UploadOutlined />}>Выбрать файл</Button>
                        )}
                      </Form.Item>

                      <Form.Item label="Название">
                        <Input placeholder="Введите название документа" />
                      </Form.Item>

                      <Form.Item label="Номер документа">
                        <Input placeholder="Например, Д-123/2025" />
                      </Form.Item>

                      <Form.Item label="Дата документа">
                        <Input placeholder="01.09.2025" />
                      </Form.Item>

                      <Form.Item label="Длительность">
                        <Input placeholder="Например, 1 год" />
                      </Form.Item>

                      <Form.Item label="Срок подписания акта">
                        <Input placeholder="Например, 5 дней" />
                      </Form.Item>

                      <Form.Item label="Срок оплаты акта">
                        <Input placeholder="Например, 10 дней" />
                      </Form.Item>

                      <Form.Item label="Кем подписывается">
                        <Select
                          placeholder="Выберите сторону"
                          options={[
                            { value: 'employee', label: 'Сотрудником компании' },
                            { value: 'platform', label: 'Платформой' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item label="Комментарий" style={{ marginBottom: 0 }}>
                        <Input.TextArea
                          rows={3}
                          placeholder="Добавьте комментарий при необходимости"
                        />
                      </Form.Item>
                    </>
                  )}
                </Form>
              </Card>
            </div>

            {/* Действия */}
            <div className="create-doc-actions">
              <Button type="primary" size="large" onClick={handleSubmit}>
                Создать документ
              </Button>
              <Button size="large" onClick={() => navigate(-1)}>
                Отмена
              </Button>
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
