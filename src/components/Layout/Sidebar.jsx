import { useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Typography } from 'antd'
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  SwapOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import { useAuth } from '../../contexts/AuthContext'

const { Sider } = Layout

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/produtos', icon: <ShoppingCartOutlined />, label: 'Produtos' },
  { key: '/movimentacoes', icon: <SwapOutlined />, label: 'Movimentações' },
]

export default function Sidebar({ collapsed, onCollapse }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
      }}
    >
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 700,
          fontSize: collapsed ? 14 : 18,
          whiteSpace: 'nowrap',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {collapsed ? '📦' : '📦 EstoqueApp'}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
      />
      <div style={{ position: 'absolute', bottom: 16, width: '100%', padding: '0 16px' }}>
        <Typography.Text
          style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, display: 'block', marginBottom: 8 }}
          ellipsis
        >
          {collapsed ? '' : user?.nome}
        </Typography.Text>
        <Menu
          theme="dark"
          mode="inline"
          selectable={false}
          items={[
            {
              key: 'logout',
              icon: <LogoutOutlined />,
              label: 'Sair',
              onClick: handleLogout,
            },
          ]}
        />
      </div>
    </Sider>
  )
}
