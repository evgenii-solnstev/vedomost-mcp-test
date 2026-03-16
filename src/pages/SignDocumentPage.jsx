import React, { useState } from 'react'
import {
  Layout,
  Menu,
  Typography,
  Button,
  Row,
  Col,
  Modal,
  Input,
  Spin,
} from 'antd'
import { ArrowLeftOutlined, BellOutlined } from '@ant-design/icons'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import './TasksPageLayout.css'
import './SignDocumentPage.css'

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

const SAMPLE_PDF_URL = 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf'

export default function SignDocumentPage() {
  const navigate = useNavigate()
  const { id, executorId } = useParams()
  const location = useLocation()
  const fromTask = location.state?.fromTask

  const [otpModalOpen, setOtpModalOpen] = useState(false)
  const [otpValue, setOtpValue] = useState('')
  const [loading, setLoading] = useState(false)

  const handleBack = () => {
    if (fromTask) {
      navigate(`/task/${id}`, { state: { fromTask } })
    } else {
      navigate(-1)
    }
  }

  const handleOpenOtpModal = () => {
    setOtpValue('')
    setOtpModalOpen(true)
  }

  const handleOtpSubmit = () => {
    if (otpValue.length !== 4) return
    setLoading(true)
    setOtpModalOpen(false)
    setTimeout(() => {
      const updatedFromTask = {
        ...(fromTask ?? {}),
        activeTab: 'responses',
        selectedResponseId: executorId,
        docStatusByExecutor: {
          ...(fromTask?.docStatusByExecutor ?? {}),
          [executorId]: 'signed',
        },
        scrollY: 0,
      }
      setLoading(false)
      navigate(`/task/${id}`, { state: { fromTask: updatedFromTask } })
    }, 1000)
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
        <Content className="sign-doc-content">
          {loading ? (
            <div className="sign-doc-loading">
              <Spin size="large" />
              <Text style={{ marginTop: 16 }}>Подписание…</Text>
            </div>
          ) : (
            <>
              <div className="sign-doc-header">
                <Button type="text" icon={<ArrowLeftOutlined />} onClick={handleBack} className="task-detail-back">
                  Назад
                </Button>
                <Title level={3} className="sign-doc-title">
                  Подписание документа
                </Title>
              </div>

              <div className="sign-doc-preview">
                <iframe
                  title="Превью документа"
                  src={SAMPLE_PDF_URL}
                  className="sign-doc-iframe"
                />
              </div>

              <div className="sign-doc-panel">
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={{ span: 5, offset: 7 }}>
                    <div className="sign-doc-panel__right">
                      <Button type="primary" size="large" onClick={handleOpenOtpModal} block>
                        Подписать договор
                      </Button>
                    </div>
                  </Col>
                </Row>
              </div>
            </>
          )}
        </Content>
      </Layout>

      <Modal
        open={otpModalOpen}
        onCancel={() => setOtpModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setOtpModalOpen(false)}>
            Отмена
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={handleOtpSubmit}
            disabled={otpValue.length !== 4}
          >
            Подтвердить
          </Button>,
        ]}
        title="Введите код из СМС"
        width={400}
        destroyOnClose
      >
        <div className="sign-doc-otp-wrap">
          <Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>
            Введите 4-значный код, отправленный на ваш номер
          </Text>
          <Input.OTP
            length={4}
            value={otpValue}
            onChange={setOtpValue}
            size="large"
          />
        </div>
      </Modal>
    </Layout>
  )
}
