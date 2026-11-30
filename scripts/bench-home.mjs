import { once } from 'node:events'
import http from 'node:http'
import { gunzipSync } from 'node:zlib'

const url = new URL(process.argv[2] ?? 'http://127.0.0.1:3000/')
const runs = Number(process.argv[3] ?? 5)

async function request(path) {
  const req = http.get(new URL(path, url), {
    headers: { 'Accept-Encoding': 'gzip' },
  })
  const [response] = await once(req, 'response')

  if (response.statusCode !== 200) {
    response.resume()
    throw new Error(`${response.statusCode} ${path}`)
  }

  const chunks = []
  for await (const chunk of response) chunks.push(chunk)
  const wire = Buffer.concat(chunks)
  const decoded = response.headers['content-encoding'] === 'gzip'
    ? gunzipSync(wire)
    : wire

  return { wire, decoded }
}

for (let run = 1; run <= runs; run += 1) {
  const home = await request(url)
  const scripts = [...new Set(
    Array.from(
      home.decoded.toString().matchAll(/<script\b[^>]*\bsrc="([^"]+\.js)"/g),
      ([, path]) => path
    )
  )]
  if (!scripts.length) throw new Error('No initial script URLs found')

  const responses = await Promise.all(scripts.map(request))
  console.log(JSON.stringify({
    run,
    initialScripts: responses.length,
    wireBytes: responses.reduce((sum, asset) => sum + asset.wire.length, 0),
    decodedBytes: responses.reduce((sum, asset) => sum + asset.decoded.length, 0),
  }))
}
