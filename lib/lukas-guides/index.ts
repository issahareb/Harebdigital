import type { Guide } from './types'
import assistant from './autonomer-ki-assistent'
import teams from './unternehmen'
import hosting from './selbst-hosten'
import iphone from './iphone'
import openclaw from './openclaw-alternative'
import hermes from './hermes-agent-vergleich'
import benchmarks from './benchmarks'
import docs from './dokumentation'
import callbacks from './ki-telefonassistent-handwerk'
import email from './email-freigabe'
import workflows from './n8n'
import comparison from './agentenvergleich'

export const guides: Guide[] = [
  assistant, teams, callbacks, email, workflows, hosting, iphone,
  openclaw, hermes, comparison, benchmarks, docs,
]
export const guidePath = (slug: string) => `/lukas/${slug}/`
export const guideParams = () => guides.map(({ slug }) => ({ topic: slug }))
