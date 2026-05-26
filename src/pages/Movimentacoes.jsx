import { useState, useMemo } from 'react'
import { Table, Button, Typography, Tag, Space, Input, Row, Col } from 'antd'
import { PlusOutlined, SwapOutlined, SearchOutlined } from '@ant-design/icons'
import { useEstoque } from '../contexts/EstoqueContext'
import MovimentacaoForm from '../components/Movimentacao/MovimentacaoForm'

const { Title } = Typography

export default function Movimentacoes() {
  const { movimentacoes } = useEstoque()
  const [modalOpen, setModalOpen] = useState(false)
  const [searchProduto, setSearchProduto] = useState('')

  const filtered = useMemo(() => {
    if (!searchProduto) return movimentacoes
    const s = searchProduto.toLowerCase()
    return movimentacoes.filter(
      (m) =>
        m.produtoNome.toLowerCase().includes(s) ||
        m.observacao?.toLowerCase().includes(s)
    )
  }, [movimentacoes, searchProduto])

  const columns = [
    {
      title: 'Data/Hora',
      dataIndex: 'data',
      key: 'data',
      width: 160,
      sorter: (a, b) => new Date(a.data) - new Date(b.data),
      defaultSortOrder: 'descend',
      render: (data) =>
        data.toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
    },
    { title: 'Produto', dataIndex: 'produtoNome', key: 'produtoNome', ellipsis: true },
    {
      title: 'Tipo',
      dataIndex: 'tipo',
      key: 'tipo',
      width: 100,
      align: 'center',
      render: (tipo) => (
        <Tag color={tipo === 'Entrada' ? 'green' : 'red'}>
          {tipo === 'Entrada' ? 'ENTRADA' : 'SAÍDA'}
        </Tag>
      ),
    },
    {
      title: 'Qtd',
      dataIndex: 'quantidade',
      key: 'quantidade',
      width: 70,
      align: 'center',
      render: (qtd, record) => (
        <span style={{ fontWeight: 600, color: record.tipo === 'Entrada' ? '#52c41a' : '#ff4d4f' }}>
          {record.tipo === 'Entrada' ? '+' : '-'}{qtd}
        </span>
      ),
    },
    {
      title: 'Saldo Anterior',
      dataIndex: 'saldoAnterior',
      key: 'saldoAnterior',
      width: 120,
      align: 'center',
    },
    {
      title: 'Saldo Atual',
      dataIndex: 'saldoPos',
      key: 'saldoPos',
      width: 110,
      align: 'center',
      render: (val) => <strong>{val}</strong>,
    },
    {
      title: 'Observação',
      dataIndex: 'observacao',
      key: 'observacao',
      width: 200,
      ellipsis: true,
      render: (obs) => obs || '-',
    },
  ]

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Movimentações de Estoque
      </Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} md={8}>
          <Input
            placeholder="Buscar por produto ou observação..."
            prefix={<SearchOutlined />}
            value={searchProduto}
            onChange={(e) => setSearchProduto(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={{ span: 4, offset: 12 }} style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModalOpen(true)}
          >
            Nova Movimentação
          </Button>
        </Col>
      </Row>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showTotal: (total) => `${total} movimentação(ões)`,
        }}
        scroll={{ x: 900 }}
        locale={{
          emptyText: (
            <Space>
              <SwapOutlined />
              <span>Nenhuma movimentação registrada.</span>
            </Space>
          ),
        }}
      />

      <MovimentacaoForm
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}
