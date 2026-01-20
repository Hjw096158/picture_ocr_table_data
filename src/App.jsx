import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import UploadPage from './pages/UploadPage.jsx'
import ManagePage from './pages/ManagePage.jsx'
import { Layout, Menu } from 'antd'

const { Header, Content } = Layout

function App() {
  return (
    <Router>
      <Layout className="min-h-screen">
        <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div className="text-xl font-bold text-blue-600">图片表格识别应用</div>
          <Menu mode="horizontal" defaultSelectedKeys={['upload']} style={{ borderBottom: 0 }}>
            <Menu.Item key="upload">
              <Link to="/">上传识别</Link>
            </Menu.Item>
            <Menu.Item key="manage">
              <Link to="/manage">数据管理</Link>
            </Menu.Item>
          </Menu>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', minHeight: 280 }}>
          <Routes>
            <Route path="/" element={<UploadPage />} />
            <Route path="/manage" element={<ManagePage />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  )
}

export default App