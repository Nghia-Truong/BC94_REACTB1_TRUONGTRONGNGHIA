import Card from './card.jsx'
export default function List() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-4">
      <Card />
      <Card />
      <Card />
      <Card />
    </div>
  )
}
