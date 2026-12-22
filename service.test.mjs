import test from 'node:test'
import assert from 'node:assert/strict'
import {entity} from './entity/index.mjs'
test("site metadata",async()=>{
  assert.ok((r=>r.name==='Clinic'&&r.verified===false)(await entity({"html":"<meta property=\"og:site_name\" content=\"Clinic\">"})))
})
test("JSON-LD",async()=>{
  assert.ok((r=>r.name==='Builder')(await entity({"html":"<script type=\"application/ld+json\">{\"@type\":\"Organization\",\"name\":\"Builder\"}</script>"})))
})
test("schema subtype",async()=>{
  assert.ok((r=>r.name==='College')(await entity({"html":"<script type=\"application/ld+json\">{\"@type\":\"EducationalOrganization\",\"name\":\"College\"}</script>"})))
})
