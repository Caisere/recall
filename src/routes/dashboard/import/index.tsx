import { ImportTabs } from '#/components/web/dashboard/import/import-tabs'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/import/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-1 items-center justify-center py-8">
      <div className="w-full max-w-2xl space-y-6 px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Import Content</h1>
          <p className="text-muted-foreground pt-1">
            Save web pages to your library for later reading
          </p>
        </div>
        <ImportTabs />
      </div>
    </div>
  )
}
