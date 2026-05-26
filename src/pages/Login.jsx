import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Form, Input, Button, Typography, message, Alert } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'

const { Title, Text } = Typography

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (values) => {
    setLoading(true)
    setError('')
    setTimeout(() => {
      const result = login(values.username, values.password)
      if (result.ok) {
        message.success('Login realizado com sucesso!')
        navigate('/dashboard', { replace: true })
      } else {
        setError(result.error)
      }
      setLoading(false)
    }, 400)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #1677ff 0%, #0958d9 100%)',
      }}
    >
      <Card
        style={{ width: 400, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
        bordered={false}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <span style={{ fontSize: 48 }}>📦</span>
          <Title level={3} style={{ marginTop: 8, marginBottom: 0 }}>
            EstoqueApp
          </Title>
          <Text type="secondary">Faça login para continuar</Text>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
            closable
            onClose={() => setError('')}
          />
        )}

        <Form layout="vertical" onFinish={handleSubmit} autoComplete="off">
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Informe o usuário' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Usuário"
              size="large"
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Informe a senha' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Senha"
              size="large"
            />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Entrar
            </Button>
          </Form.Item>
        </Form>

        <div
          style={{
            marginTop: 16,
            padding: 12,
            background: '#f6f8fa',
            borderRadius: 6,
            fontSize: 12,
          }}
        >
          <Text type="secondary" strong>Credenciais de teste:</Text>
          <br />
          <Text type="secondary">admin / admin (admin)</Text>
          <br />
          <Text type="secondary">user / user (usuário)</Text>
        </div>
      </Card>
    </div>
  )
}
