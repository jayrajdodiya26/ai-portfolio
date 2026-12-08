'use client';

import { useState } from 'react';
import { acknowledgeFixture, answerSample, reportSample, reportingFixture, reviewFixture } from './demo-logic.mjs';

function Recruitment() {
  const [candidate, setCandidate] = useState('SYN-001');
  const [packet, setPacket] = useState(null);
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <>
      <form onSubmit={event => {
        event.preventDefault();
        setPacket(reviewFixture(candidate));
        setAcknowledged(false);
      }}>
        <label>Synthetic résumé
          <select value={candidate} onChange={event => {
            setCandidate(event.target.value);
            setPacket(null);
            setAcknowledged(false);
          }}>
            <option value="SYN-001">SYN-001 · Retail operations</option>
            <option value="SYN-002">SYN-002 · Customer service</option>
          </select>
        </label>
        <button className="button">Review source evidence</button>
      </form>
      {packet && <div className="demo-result">
        <h3>Evidence from {packet.source}</h3>
        <ol>{packet.evidence.map(item => <li key={item.line}>{item.quote}</li>)}</ol>
        <button className="button" disabled={acknowledged} onClick={() => {
          setAcknowledged(acknowledgeFixture(packet).status === 'review_acknowledged');
        }}>Acknowledge review</button>
        <p role="status">{acknowledged ? 'Review acknowledged for this browser session.' : 'Awaiting human acknowledgment.'}</p>
      </div>}
    </>
  );
}

const questions = [
  'What is the return policy?',
  'How should I store the gel?',
  'Can you track order TEST-012?',
  'The gel caused a rash. Can I return it?',
];

function Support() {
  const [question, setQuestion] = useState(questions[0]);
  const [reply, setReply] = useState(null);

  return (
    <>
      <form onSubmit={event => {
        event.preventDefault();
        setReply(answerSample(question));
      }}>
        <label>Sample question
          <select value={question} onChange={event => {
            setQuestion(event.target.value);
            setReply(null);
          }}>
            {questions.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <button className="button">Get response</button>
      </form>
      {reply && <div className="demo-result" role="status">
        <h3>{reply.status === 'answered' ? 'Approved answer' : 'Human handoff'}</h3>
        <p>{reply.answer}</p>
        {reply.sourceIds.length > 0 && <p>Sample knowledge source · {reply.sourceIds.join(', ')}</p>}
        {reply.handoff && <p>Escalation category · {reply.reason}</p>}
      </div>}
    </>
  );
}

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const money = value => value === null ? '—' : currency.format(value / 100);

function Reporting() {
  const [from, setFrom] = useState(reportingFixture.from);
  const [to, setTo] = useState(reportingFixture.to);
  const [report, setReport] = useState(null);

  return (
    <>
      <p>Sample orders span December 1–8, 2026. Both dates are included.</p>
      <form onSubmit={event => {
        event.preventDefault();
        setReport(reportSample(from, to));
      }}>
        <label>Start date<input type="date" required value={from} onChange={event => {
          setFrom(event.target.value);
          setReport(null);
        }} /></label>
        <label>End date<input type="date" required value={to} onChange={event => {
          setTo(event.target.value);
          setReport(null);
        }} /></label>
        <button className="button">Calculate KPIs</button>
      </form>
      {report && <div className="demo-result" role="status">
        {report.error ? <p>{report.error}</p> : <>
          <h3>Results for {report.period.from} through {report.period.to}</h3>
          <dl className="demo-kpis">
            <div><dt>Orders</dt><dd>{report.metrics.orderCount}</dd></div>
            <div><dt>Gross sales</dt><dd>{money(report.metrics.grossMinor)}</dd></div>
            <div><dt>Refunds</dt><dd>{money(report.metrics.refundedMinor)}</dd></div>
            <div><dt>Net sales</dt><dd>{money(report.metrics.netMinor)}</dd></div>
          </dl>
          <p>{report.summary}</p>
        </>}
      </div>}
    </>
  );
}

const demos = {
  recruitment: {
    Component: Recruitment,
    instruction: 'Choose a fictional résumé and click Review source evidence. Compare the quoted lines, then acknowledge the review.',
  },
  'skincare-support': {
    Component: Support,
    instruction: 'Try the return-policy question for an approved answer. Then pick the order-tracking question to see a human handoff.',
  },
  'business-reporting': {
    Component: Reporting,
    instruction: 'Click Calculate KPIs to see gross sales, refunds, and net sales. Change the dates to see which orders count.',
  },
};

export default function WorkflowDemo({ slug, hasGroq }) {
  const { Component: Demo, instruction } = demos[slug];
  return (
    <section className="section workflow-demo" id="demo">
      <h2>Try the demo</h2>
      <p>{instruction}</p>
      <Demo />
      <p className="muted demo-note">
        This browser demo uses sample data. <a href="#workflow">See how the original n8n workflow runs</a>.
        {hasGroq && ' The public demo makes no GroqCloud API calls.'}
      </p>
    </section>
  );
}
