import { lazy } from 'react'
import type { ModuleConfig } from 'shared'

export default {
  name: 'Link Vault',
  icon: 'tabler:link',
  routes: {
    'link-vault': lazy(() => import('@'))
  },
  category: 'Storage'
} satisfies ModuleConfig
