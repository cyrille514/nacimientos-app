import { Link } from 'react-router-dom'
import { Button, Card, EmptyState, PageHeader, Search } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Página no encontrada" />
      <Card>
        <EmptyState
          icon={Search}
          title="Esta dirección no existe"
          description="La página que buscas no existe o ya no está disponible."
          action={
            <Button as={Link} to="/panel">
              Ir al Panel
            </Button>
          }
        />
      </Card>
    </>
  )
}
