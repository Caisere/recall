import {
  Card,
  CardDescription,
  CardTitle,
  CardHeader,
} from '#/components/ui/card'

export function BulkTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Import</CardTitle>
        <CardDescription>
          Discover and import multiple URLs from a website at once
        </CardDescription>
      </CardHeader>
    </Card>
  )
}
