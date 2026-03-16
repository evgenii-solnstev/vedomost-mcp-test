import React from 'react'
import { ConfigProvider } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TasksPage from './pages/TasksPage'
import TaskDetailPage from './pages/TaskDetailPage'
import ScenarioFlow from './pages/ScenarioFlow'
import CreateDocumentPage from './pages/CreateDocumentPage'
import SignDocumentPage from './pages/SignDocumentPage'

const theme = {
  token: {
    colorPrimary: '#722ED1',
  },
}

export default function App() {
  return (
    <ConfigProvider locale={ruRU} theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TasksPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/task/:id" element={<TaskDetailPage />} />
          <Route path="/task/:id/create-document/:executorId" element={<CreateDocumentPage />} />
          <Route path="/task/:id/sign-document/:executorId" element={<SignDocumentPage />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}
