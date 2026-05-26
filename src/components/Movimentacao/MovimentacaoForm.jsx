import { useEffect } from 'react'
import { Modal, Form, Select, InputNumber, Input, Button, Space, message } from 'antd'
import { useEstoque } from '../../contexts/EstoqueContext'

export default function MovimentacaoForm({ open, onClose }) {
  const [form] = Form.useForm()
  const { produtos, addMovimentacao } = useEstoque()

  useEffect(() => {
    if (open) {
      form.resetFields()
    }
  }, [open, form])

  const handleFinish = (values) => {
    const produto = produtos.find((p) => p.id === values.produtoId)

    if (values.tipo === 'Saida' && values.quantidade > produto.quantidade) {
      message.error(
        `Estoque insuficiente! Disponível: ${produto.quantidade} unidade(s).`
      )
      return
    }

    addMovimentacao(values)
    message.success('Movimentação registrada com sucesso!')
    form.resetFields()
    onClose()
  }

  const produtosAtivos = produtos.filter((p) => p.status === 'Ativo')

  return (
    <Modal
      title="Nova Movimentação"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          name="produtoId"
          label="Produto"
          rules={[{ required: true, message: 'Selecione um produto' }]}
        >
          <Select
            showSearch
            placeholder="Busque e selecione um produto"
            optionFilterProp="label"
            options={produtosAtivos.map((p) => ({
              label: `${p.sku} - ${p.nome} (${p.quantidade} em estoque)`,
              value: p.id,
            }))}
          />
        </Form.Item>

        <Space style={{ width: '100%' }} size={16}>
          <Form.Item
            name="tipo"
            label="Tipo"
            rules={[{ required: true, message: 'Selecione o tipo' }]}
            style={{ width: '100%' }}
          >
            <Select
              placeholder="Tipo de movimentação"
              options={[
                { label: 'Entrada', value: 'Entrada' },
                { label: 'Saída', value: 'Saida' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="quantidade"
            label="Quantidade"
            rules={[{ required: true, message: 'Informe a quantidade' }]}
            style={{ width: '100%' }}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
              placeholder="Quantidade"
            />
          </Form.Item>
        </Space>

        <Form.Item name="observacao" label="Observação">
          <Input.TextArea rows={2} placeholder="Motivo da movimentação..." />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>Cancelar</Button>
            <Button type="primary" htmlType="submit">
              Registrar Movimentação
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  )
}
