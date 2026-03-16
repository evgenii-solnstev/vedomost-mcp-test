import React from 'react'
import { Typography, Button, Space } from 'antd'
import { Link } from 'react-router-dom'

const { Title, Text } = Typography

export default function ScenarioFlow() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Space direction="vertical" size={16} align="center">
        <Title level={3} style={{ margin: 0 }}>
          Стартовый сценарий
        </Title>
        <Text type="secondary">
          Этот экран-заглушка добавлен для прототипа. Перейдите к списку заданий, чтобы протестировать навигацию.
        </Text>
        <Button type="primary">
          <Link to="/tasks">К заданиям</Link>
        </Button>
      </Space>
    </div>
  )
}

