import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SingleTab } from './single-tab'
import { BulkTab } from './bulk-tab'
import { Globe, LinkIcon } from 'lucide-react'

export function ImportTabs() {
  return (
    <Tabs defaultValue="single" className="w-100">
      <TabsList className="grid w-full grid-col-2">
        <TabsTrigger value="single" className="gap-2">
          <LinkIcon className="size-4" />
          <span>Single URL</span>
        </TabsTrigger>
        <TabsTrigger value="bulk" className="gap-2">
          <Globe />
          <span>Bulk URL</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <SingleTab />
      </TabsContent>
      <TabsContent value="password">
        <BulkTab />
      </TabsContent>
    </Tabs>
  )
}
