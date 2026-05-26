import { Row, Col, Card, Typography, Divider, Space, Tag } from 'antd'
import {
  ShoppingCartOutlined,
  WarningOutlined,
  SwapOutlined,
  InboxOutlined,
} from '@ant-design/icons'
import StatCard from '../components/Dashboard/StatCard'
import LowStockAlert from '../components/Dashboard/LowStockAlert'
import { useEstoque } from '../contexts/EstoqueContext'

const { Title } = Typography

export default function Dashboard() {
  const { produtos, produtosEstoqueBaixo, movimentacoesMes } = useEstoque()
  const totalMovimentacoes = movimentacoesMes.length
  const entradasMes = movimentacoesMes.filter((m) => m.tipo === 'Entrada').length
  const saidasMes = movimentacoesMes.filter((m) => m.tipo === 'Saida').length

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Dashboard
      </Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Produtos Cadastrados"
            value={produtos.length}
            color="#1677ff"
            icon={<InboxOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Estoque Baixo"
            value={produtosEstoqueBaixo.length}
            color={produtosEstoqueBaixo.length > 0 ? '#ff4d4f' : '#52c41a'}
            icon={<WarningOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Entradas (mês)"
            value={entradasMes}
            color="#52c41a"
            icon={<SwapOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Saídas (mês)"
            value={saidasMes}
            color="#fa8c16"
            icon={<SwapOutlined />}
          />
        </Col>
      </Row>

      <Divider />

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title={
              <Space>
                <WarningOutlined style={{ color: '#ff4d4f' }} />
                <span>Alertas de Estoque Baixo</span>
                <Tag color="error">{produtosEstoqueBaixo.length}</Tag>
              </Space>
            }
          >
            <LowStockAlert />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Resumo de Movimentações (Mês Atual)">
            <Row gutter={16}>
              <Col span={12}>
                <StatCard
                  title="Total de Movimentações"
                  value={totalMovimentacoes}
                  color="#1677ff"
                  icon={<SwapOutlined />}
                />
              </Col>
              <Col span={12}>
                <StatCard
                  title="Produtos Ativos"
                  value={produtos.filter((p) => p.status === 'Ativo').length}
                  color="#52c41a"
                  icon={<ShoppingCartOutlined />}
                />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
