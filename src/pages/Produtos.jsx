import { Typography } from 'antd'
import ProdutoGrid from '../components/Produto/ProdutoGrid'

const { Title } = Typography

export default function Produtos() {
  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>
        Gerenciar Produtos
      </Title>
      <ProdutoGrid />
    </div>
  )
}
