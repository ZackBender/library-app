import { createApp } from './node_modules/json-server/lib/app.js'
import { JSONFile } from 'lowdb/node'
import { Low } from 'lowdb'
import { NormalizedAdapter } from './node_modules/json-server/lib/adapters/normalized-adapter.js'
import { Observer } from './node_modules/json-server/lib/adapters/observer.js'

const PORT = 3000

const adapter = new JSONFile('db.json')
const observer = new Observer(new NormalizedAdapter(adapter))
const db = new Low(observer, {})
await db.read()

const app = createApp(db, { logger: false })

// Фикс кодировки: без charset=utf-8 браузер показывает кириллицу кракозябрами
app.use((_req, res, next) => {
  const origJson = res.json.bind(res)
  res.json = (body) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    return origJson(body)
  }
  next()
})

app.listen(PORT, () => {
  console.log(`JSON Server запущен на http://localhost:${PORT}`)
  console.log(`Эндпоинты: ${Object.keys(db.data).map(k => `http://localhost:${PORT}/${k}`).join(', ')}`)
})
