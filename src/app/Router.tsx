import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'


import FormBuilderPage from '../features/form-builder/pages/FormBuilderPage'

import TodoListPage from '../features/todos/pages/TodoListPage'
import FormPreviewPage from '../features/form-builder/pages/FormPreviewPage'
import Navbar from '../shared/components/Navbar'

const Router = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/todos" replace />} />
        <Route path="/todos" element={<TodoListPage />} />
        <Route path="/form-builder" element={<FormBuilderPage />} />
        <Route path="/form-preview" element={<FormPreviewPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Router