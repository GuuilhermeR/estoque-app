import { Table, Tag, Typography } from 'antd'
import { WarningOutlined } from '@ant-design/icons'
import { useEstoque } from '../../contexts/EstoqueContext'

const columns = [
  { title: 'SKU', dataIndex: 'sku', key: 'sku', width: 90 },
  { title: 'Produto', dataIndex: 'nome', key: 'nome', ellipsis: true },
  {
    title: 'Qtd',
    dataIndex: 'quantidade',
    key: 'quantidade',
    width: 70,
    align: 'center',
    render: (qtd, record) => (
      <Tag color={qtd === 0 ? 'red' : qtd <= record.estoqueMinimo ? 'orange' : 'default'}>
        {qtd}
      </Tag>
    ),
  },
  {
    title: 'Est. Mín.',
    dataIndex: 'estoqueMinimo',
    key: 'estoqueMinimo',
    width: 80,
    align: 'center',
  },
]

export default function LowStockAlert() {
  const { produtosEstoqueBaixo } = useEstoque()

  if (produtosEstoqueBaixo.length === 0) {
    return (
      <Typography.Text type="secondary">
        Nenhum produto com estoque crítico no momento.
      </Typography.Text>
    )
  }

  return (
    <Table
      dataSource={produtosEstoqueBaixo}
      columns={columns}
      rowKey="id"
      pagination={false}
      size="small"
      locale={{
        emptyText: (
          <span>
            <WarningOutlined /> Nenhum alerta
          </span>
        ),
      }}
    />
  )
}
