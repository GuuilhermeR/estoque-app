import { useState, useMemo } from 'react'
import { Table, Input, Select, Tag, Space, Button, Tooltip, Popconfirm, Row, Col } from 'antd'
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import { useEstoque } from '../../contexts/EstoqueContext'
import ProdutoForm from './ProdutoForm'

const statusColors = {
  Ativo: 'green',
  Inativo: 'orange',
  Descontinuado: 'red',
}

export default function ProdutoGrid() {
  const { produtos, deleteProduto, addProduto, categorias } = useEstoque()
  const [search, setSearch] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState(null)
  const [filtroStatus, setFiltroStatus] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduto, setEditingProduto] = useState(null)

  const filtered = useMemo(() => {
    let data = produtos
    if (search) {
      const s = search.toLowerCase()
      data = data.filter(
        (p) =>
          p.nome.toLowerCase().includes(s) ||
          p.sku.toLowerCase().includes(s) ||
          p.fornecedor?.toLowerCase().includes(s)
      )
    }
    if (filtroCategoria) data = data.filter((p) => p.categoria === filtroCategoria)
    if (filtroStatus) data = data.filter((p) => p.status === filtroStatus)
    return data
  }, [produtos, search, filtroCategoria, filtroStatus])

  const handleEdit = (produto) => {
    setEditingProduto(produto)
    setModalOpen(true)
  }

  const handleNew = () => {
    setEditingProduto(null)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setEditingProduto(null)
  }

  const handleDuplicate = (produto) => {
    const { id, sku, ...rest } = produto
    addProduto({ ...rest, nome: `${rest.nome} (cópia)` })
  }

  const columns = [
    { title: 'SKU', dataIndex: 'sku', key: 'sku', width: 90 },
    { title: 'Nome', dataIndex: 'nome', key: 'nome', ellipsis: true },
    {
      title: 'Categoria',
      dataIndex: 'categoria',
      key: 'categoria',
      width: 130,
      render: (cat) => <Tag>{cat}</Tag>,
    },
    {
      title: 'Qtd',
      dataIndex: 'quantidade',
      key: 'quantidade',
      width: 70,
      align: 'center',
      sorter: (a, b) => a.quantidade - b.quantidade,
      render: (qtd, record) => (
        <span
          style={{
            fontWeight: 600,
            color:
              qtd === 0
                ? '#ff4d4f'
                : qtd <= record.estoqueMinimo
                ? '#fa8c16'
                : '#52c41a',
          }}
        >
          {qtd}
        </span>
      ),
    },
    {
      title: 'Est. Mín.',
      dataIndex: 'estoqueMinimo',
      key: 'estoqueMinimo',
      width: 80,
      align: 'center',
    },
    {
      title: 'Preço',
      dataIndex: 'preco',
      key: 'preco',
      width: 110,
      align: 'right',
      sorter: (a, b) => a.preco - b.preco,
      render: (preco) =>
        preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      align: 'center',
      render: (status) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      ),
    },
    {
      title: 'Ações',
      key: 'acoes',
      width: 130,
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Editar">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="Duplicar">
            <Button
              type="text"
              icon={<CopyOutlined />}
              onClick={() => handleDuplicate(record)}
            />
          </Tooltip>
          <Tooltip title="Excluir">
            <Popconfirm
              title="Excluir produto?"
              description={`Remover "${record.nome}"?`}
              onConfirm={() => deleteProduto(record.id)}
              okText="Sim"
              cancelText="Não"
            >
              <Button type="text" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8} md={6}>
          <Input
            placeholder="Buscar por nome, SKU ou fornecedor..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Select
            placeholder="Categoria"
            value={filtroCategoria}
            onChange={setFiltroCategoria}
            allowClear
            style={{ width: '100%' }}
            options={categorias.map((c) => ({ label: c, value: c }))}
          />
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Select
            placeholder="Status"
            value={filtroStatus}
            onChange={setFiltroStatus}
            allowClear
            style={{ width: '100%' }}
            options={[
              { label: 'Ativo', value: 'Ativo' },
              { label: 'Inativo', value: 'Inativo' },
              { label: 'Descontinuado', value: 'Descontinuado' },
            ]}
          />
        </Col>
        <Col xs={24} sm={24} md={{ span: 4, offset: 6 }} style={{ textAlign: 'right' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleNew}>
            Novo Produto
          </Button>
        </Col>
      </Row>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: false,
          showTotal: (total) => `${total} produto(s)`,
        }}
        scroll={{ x: 800 }}
        locale={{
          emptyText: search || filtroCategoria || filtroStatus
            ? 'Nenhum produto encontrado com os filtros aplicados.'
            : 'Nenhum produto cadastrado.',
        }}
      />

      <ProdutoForm
        open={modalOpen}
        onClose={handleCloseModal}
        produto={editingProduto}
      />
    </div>
  )
}
