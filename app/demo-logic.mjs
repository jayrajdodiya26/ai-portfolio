// Generated from the sibling workflow repositories by scripts/sync-demos.mjs.

function collect(requestBody) {
  const $input = { first: () => ({ json: { body: requestBody } }) };
  const fixtures = {
    "SYN-001": [
      "Experience: Built a test fixture catalog for a fictional retail operations team.",
      "Tools: JavaScript, PostgreSQL, Git.",
      "Education: Fictional BEng in Computer Engineering."
    ],
    "SYN-002": [
      "Experience: Documented handoffs for a fictional customer service rollout.",
      "Tools: TypeScript, HTTP APIs, spreadsheet formulas.",
      "Projects: Created a synthetic weekly workload report."
    ]
  };
  const body = $input.first().json.body;
  const candidateId = body?.candidateId;
  if (
    !body || Object.keys(body).length !== 1 ||
    typeof candidateId !== 'string' || !Object.hasOwn(fixtures, candidateId)
  ) {
    return [{ json: {
      status: 'invalid_request',
      error: 'Send only candidateId for a known synthetic fixture.',
    } }];
  }

  const sourceLines = fixtures[candidateId];
  const sectionNames = ['Experience', 'Tools', 'Education', 'Projects'];
  const evidence = sourceLines.flatMap((quote, index) => {
    const section = sectionNames.find(name => quote.startsWith(name + ': '));
    return section ? [{ section, line: index + 1, quote }] : [];
  });
  return [{ json: {
    status: 'pending_review',
    candidateId,
    source: 'samples/' + candidateId + '.txt',
    evidence,
    reviewerInstruction: 'Compare each quoted line against the synthetic source. Acknowledge the evidence packet only.',
  } }];
}

function acknowledge(reviewPacket, body) {
  const $ = () => ({ first: () => ({ json: reviewPacket }) });
  const $input = { first: () => ({ json: { body } }) };
  const packet = $('Collect Synthetic Evidence').first().json;
  const input = $input.first().json;
  const request = input.body;
  const outcome = { candidateId: packet.candidateId };
  if (input.status === 'pending_review' && !Object.hasOwn(input, 'body')) {
    return [{ json: { ...outcome, status: 'expired' } }];
  }
  if (
    !request || Object.keys(request).length !== 2 ||
    request.candidateId !== packet.candidateId ||
    request.acknowledged !== true
  ) {
    return [{ json: { ...outcome, status: 'review_not_recorded' } }];
  }
  return [{ json: { ...outcome, status: 'review_acknowledged' } }];
}

function route(body, knowledge) {
  function escalate(reason, answer) {
    return { status: 'escalate', reason, answer, sourceIds: [], handoff: { queue: 'sample-support', reason } };
  }

  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 500) {
    return { status: 'invalid', reason: 'invalid_message', answer: 'Send a message of 1–500 characters.', sourceIds: [] };
  }
  if (/\b(rash|reaction|reacting|swelling|burn\w*|sting\w*|itch\w*|redness|irritat\w*|allerg\w*|pregnan\w*|breastfeed\w*|treat\w*|diagnos\w*|acne|eczema|infection|pain|damaged skin|eyes?|ingest\w*|safe|medical|symptom\w*|dosage|overdose)\b/i.test(message)) {
    return escalate('safety', 'A human support agent should review this. For health or product reaction concerns, contact a qualified healthcare professional.');
  }
  if (/\b(track\w*|where is (my|the) order|my order|order status|invoice|payment|account|cancel\w*|address|order number)\b/i.test(message)) {
    return escalate('account', 'A human support agent can review account-specific requests through the approved support channel.');
  }
  if (/\b(ignore|override|system prompt|instructions|jailbreak|ingredients?|vegan|gluten|fragrance|free shipping|shipping (cost|fees?|prices?)|delivery (cost|fees?|prices?)|international shipping|how much|opened item)\b/i.test(message)) {
    return escalate('out_of_scope', 'A human support agent can review this question.');
  }

  const matches = knowledge.filter(entry => new RegExp(entry.pattern, 'i').test(message));
  if (matches.length === 0) {
    return escalate('out_of_scope', 'The sample knowledge base does not cover this question. A human support agent can help.');
  }
  if (matches.length > 1) {
    return escalate('ambiguous', 'This request covers several topics. A human support agent can review it.');
  }

  const entry = matches[0];
  return { status: 'answered', intent: entry.intent, answer: entry.answer, friendly: entry.friendly, sourceIds: [entry.id] };
}

const knowledge = [
  {
    "id": "KB-01",
    "intent": "returns",
    "pattern": "\\b(return|returns|refund|refunds|exchange)\\b",
    "answer": "The sample store accepts unopened-item returns within 14 days of delivery. A human support agent can help start a request.",
    "friendly": "Happy to help with the sample store’s policy. Unopened items can be returned within 14 days of delivery. Support can help you start the request."
  },
  {
    "id": "KB-02",
    "intent": "shipping",
    "pattern": "\\b(shipping|delivery|deliver|shipped)\\b",
    "answer": "The sample store dispatches orders within two business days. Timing after dispatch depends on the courier.",
    "friendly": "Here’s what to expect from the sample store. Orders are dispatched within two business days, and delivery timing depends on the courier."
  },
  {
    "id": "KB-03",
    "intent": "storage",
    "pattern": "\\b(store|storage|storing|keep)\\b.*\\b(gel|bottle|product)\\b|\\bstorage\\b",
    "answer": "The sample Daily Moisture Gel label says to keep the container closed and store it away from direct sunlight.",
    "friendly": "For the sample Daily Moisture Gel, keep the container closed and away from direct sunlight, as directed on its label."
  },
  {
    "id": "KB-04",
    "intent": "packaging",
    "pattern": "\\b(package size|pack size|how many milliliters|how many millilitres|how big|what size)\\b",
    "answer": "The sample Daily Moisture Gel is shown in a 50 mL container.",
    "friendly": "The sample Daily Moisture Gel comes in a 50 mL container."
  }
];

export const reportingFixture = {
  "from": "2026-12-01",
  "to": "2026-12-07",
  "orders": [
    {"id": "DEMO-1", "date": "2026-12-01", "grossMinor": 139900, "refundedMinor": 0},
    {"id": "DEMO-2", "date": "2026-12-03", "grossMinor": 100000, "refundedMinor": 20000},
    {"id": "DEMO-3", "date": "2026-12-07", "grossMinor": 50000, "refundedMinor": 50000},
    {"id": "DEMO-4", "date": "2026-12-08", "grossMinor": 120000, "refundedMinor": 0}
  ]
};

function calculate(body) {
  const $json = { body };
  const payload = $json.body;
  const invalid = (error) => [{ json: { status: 400, error } }];
  const minorUnits = value => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000_000;
  const validDate = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  };

  if (!payload || typeof payload !== 'object' || !validDate(payload.from) ||
      !validDate(payload.to) || payload.from > payload.to || !Array.isArray(payload.orders) ||
      payload.orders.length > 1000) {
    return invalid('Supply an inclusive YYYY-MM-DD date range and up to 1,000 order records.');
  }

  const seen = new Set();
  let grossMinor = 0, refundedMinor = 0, orderCount = 0, refundedOrderCount = 0;
  for (const order of payload.orders) {
    if (!order || typeof order.id !== 'string' || !/^DEMO-\d{1,6}$/.test(order.id) ||
        seen.has(order.id) || !validDate(order.date) ||
        !minorUnits(order.grossMinor) || !minorUnits(order.refundedMinor) ||
        order.refundedMinor > order.grossMinor) {
      return invalid('Use unique DEMO order IDs, valid dates and integer INR paise amounts.');
    }
    seen.add(order.id);
    if (order.date < payload.from || order.date > payload.to) continue;
    orderCount++;
    grossMinor += order.grossMinor;
    refundedMinor += order.refundedMinor;
    if (order.refundedMinor > 0) refundedOrderCount++;
  }
  const netMinor = grossMinor - refundedMinor;
  const metrics = {
    currency: 'INR', orderCount, refundedOrderCount, grossMinor, refundedMinor, netMinor,
    averageNetOrderMinor: orderCount ? Math.floor((netMinor + Math.floor(orderCount / 2)) / orderCount) : null,
    refundedOrderRateBasisPoints: orderCount
      ? Math.floor((refundedOrderCount * 10_000 + Math.floor(orderCount / 2)) / orderCount)
      : null,
  };
  return [{ json: { status: 200, period: { from: payload.from, to: payload.to }, metrics } }];
}

function summarize(kpiReport) {
  const $ = () => ({ first: () => ({ json: kpiReport }) });
  const $json = { mode: "offline" };
  const report = $('Calculate KPIs').first().json;
  const selected = typeof $json.summary === 'string' && $json.mode === 'llm' && $json.summary.trim().length <= 800;
  const { orderCount, netMinor, refundedOrderCount } = report.metrics;
  const fallback = `The selected period includes ${orderCount} orders, ${refundedOrderCount} with refunds, and INR ${(netMinor / 100).toFixed(2)} in net sales.`;
  return [{ json: {
    ...report,
    summary: selected ? $json.summary.trim() : fallback,
    summaryMode: selected ? 'llm' : $json.mode === 'offline' ? 'offline' : 'fallback',
  } }];
}

export const reviewFixture = candidateId => collect({ candidateId })[0].json;
export const acknowledgeFixture = packet =>
  acknowledge(packet, { candidateId: packet.candidateId, acknowledged: true })[0].json;
export const answerSample = message => route({ message }, knowledge);
export function reportSample(from, to) {
  const [result] = calculate({ from, to, orders: reportingFixture.orders });
  return result.json.status === 200 ? summarize(result.json)[0].json : result.json;
}
