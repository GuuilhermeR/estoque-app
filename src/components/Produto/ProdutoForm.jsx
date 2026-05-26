import { useEffect } from 'react'
import { Modal, Form, Input, InputNumber, Select, Button, Space } from 'antd'
import { useEstoque } from '../../contexts/EstoqueContext'

const statusOptions = [
  { label: 'Ativo', value: 'Ativo' },
  { label: 'Inativo', value: 'Inativo' },
  { label: 'Descontinuado', value: 'Descontinuado' },
]

export default function ProdutoForm({ open, onClose, produto }) {
  const [form] = Form.useForm()
  const { categorias, addProduto, updateProduto } = useEstoque()
  const isEditing = !!produto

  useEffect(() => {
    if (open) {
      if (produto) {
        form.setFieldsValue(produto)
      } else {
        form.resetFields()
        form.setFieldsValue({ status: 'Ativo' })
      }
    }
  }, [open, produto, form])

  const handleFinish = (values) => {
    if (isEditing) {
      updateProduto({ ...values, id: produto.id, sku: produto.sku })
    } else {
      addProduto(values)
    }
    form.resetFields()
    onClose()
  }

  return (
    <Modal
      title={isEditing ? 'Editar Produto' : 'Novo Produto'}
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ status: 'Ativo' }}
      >
        <Space style={{ width: '100%' }} size={16}>
          <Form.Item
            name="nome"
            label="Nome do Produto"
            rules={[{ required: true, message: 'O nome é obrigatório' }]}
            style={{ flex: 1 }}
          >
            <Input placeholder="Ex: Mouse Óptico USB" />
          </Form.Item>
          <Form.Item
            name="categoria"
            label="Categoria"
            rules={[{ required: true, message: 'Selecione a categoria' }]}
            style={{ width: 180 }}
          >
            <Select placeholder="Selecione" options={categorias.map((c) => ({ label: c, value: c }))} />
          </Form.Item>
        </Space>

        <Space style={{ width: '100%' }} size={16}>
          <Form.Item
            name="quantidade"
            label="Quantidade"
            rules={[{ required: true, message: 'Informe a quantidade' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="estoqueMinimo"
            label="Estoque Mínimo"
            rules={[{ required: true, message: 'Informe o estoque mínimo' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="preco"
            label="Preço Unitário (R$)"
            rules={[{ required: true, message: 'Informe o preço' }]}
          >
            <InputNumber min={0} precision={2} prefix="R$" style={{ width: '100%' }} />
          </Form.Item>
        </Space>

        <Space style={{ width: '100%' }} size={16}>
          <Form.Item
            name="fornecedor"
            label="Fornecedor"
            style={{ flex: 1 }}
          >
            <Input placeholder="Ex: TechDistri" />
          </Form.Item>
          <Form.Item
            name="status"
            label="Status"
            style={{ width: 180 }}
          >
            <Select options={statusOptions} />
          </Form.Item>
        </Space>

        <Form.Item name="descricao" label="Descrição">
          <Input.TextArea rows={3} placeholder="Descrição do produto..." />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>Cancelar</Button>
            <Button type="primary" htmlType="submit">
              {isEditing ? 'Salvar Alterações' : 'Cadastrar Produto'}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  )
}
