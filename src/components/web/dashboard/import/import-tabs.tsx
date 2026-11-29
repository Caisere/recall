import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SingleTab } from './single-tab'
import { BulkTab } from './bulk-tab'
import { Globe, LinkIcon } from 'lucide-react'

export function ImportTabs() {
  return (
    <Tabs defaultValue="single" className="w-full max-w-100">
      <TabsList className="flex items-center gap-2 w-full">
        <TabsTrigger value="single" className="gap-2">
          <LinkIcon className="size-4" />
          <span>Single URL</span>
        </TabsTrigger>
        <TabsTrigger value="bulk" className="gap-2">
          <Globe />
          <span>Bulk URL</span>
        </TabsTrigger>
      </TabsList>
      <>
        <TabsContent value="single">
          <SingleTab />
        </TabsContent>
        <TabsContent value="bulk">
          <BulkTab />
        </TabsContent>
      </>
    </Tabs>
  )
}
