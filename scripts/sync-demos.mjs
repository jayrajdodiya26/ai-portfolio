import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8').trimEnd();
const code = (path, name) => {
  const node = JSON.parse(read(path)).nodes.find(node => node.name === name);
  if (!node?.parameters.jsCode) throw new Error(`Missing Code node: ${name}`);
  return node.parameters.jsCode.trimEnd();
};
const indent = source => source.split('\n').map(line => line ? `  ${line}` : '').join('\n');
const adapter = (name, args, setup, source) =>
  `function ${name}(${args}) {\n${indent(setup + '\n' + source)}\n}`;

const recruitment = '../../recruitment-assistant/workflow/recruitment.json';
const generated = [
  '// Generated from the sibling workflow repositories by scripts/sync-demos.mjs.',
  adapter('collect', 'requestBody', 'const $input = { first: () => ({ json: { body: requestBody } }) };',
    code(recruitment, 'Collect Synthetic Evidence')),
  adapter('acknowledge', 'reviewPacket, body', 'const $ = () => ({ first: () => ({ json: reviewPacket }) });\nconst $input = { first: () => ({ json: { body } }) };',
    code(recruitment, 'Record Acknowledgment')),
  read('../../skincare-support/src/route.js'),
  `const knowledge = ${read('../../skincare-support/data/knowledge.json')};`,
  `export const reportingFixture = ${read('../../business-reporting/samples/orders.json')};`,
  adapter('calculate', 'body', 'const $json = { body };', read('../../business-reporting/src/kpis.js')),
  adapter('summarize', 'kpiReport', 'const $ = () => ({ first: () => ({ json: kpiReport }) });\nconst $json = { mode: "offline" };',
    read('../../business-reporting/src/finish.js')),
  `export const reviewFixture = candidateId => collect({ candidateId })[0].json;
export const acknowledgeFixture = packet =>
  acknowledge(packet, { candidateId: packet.candidateId, acknowledged: true })[0].json;
export const answerSample = message => route({ message }, knowledge);
export function reportSample(from, to) {
  const [result] = calculate({ from, to, orders: reportingFixture.orders });
  return result.json.status === 200 ? summarize(result.json)[0].json : result.json;
}`,
].join('\n\n');
writeFileSync(new URL('../app/demo-logic.mjs', import.meta.url), generated + '\n');
for (const [repo, slug] of [['recruitment-assistant', 'recruitment'], ['skincare-support', 'skincare-support'], ['business-reporting', 'business-reporting']]) {
  copyFileSync(new URL(`../../${repo}/docs/live-response.png`, import.meta.url), new URL(`../public/workflow-evidence/${slug}.png`, import.meta.url));
}
