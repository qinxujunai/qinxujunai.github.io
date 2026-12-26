import test from 'node:test';
import assert from 'node:assert/strict';
import {probe, verified, pending} from './probe.mjs';
const bvid = 'BV1fcHD6cEw3';
const page = 'https://www.bilibili.com/video/' + bvid + '/';
const response = (status, headers) => new Response(null, {status, headers});
const run = (...responses) => probe(page, async () => responses.shift(), async () => {});
test('only confirmed public video IDs can clear a restricted page', async () => {
  const check = d => run(response(412), Response.json({code:0,data:{bvid,state:0,duration:50,...d}}));
  assert.equal(verified(await check({})), true);
  assert.equal(await check({bvid:'wrong'}), pending);
  assert.equal(await check({state:-1}), 'video unavailable');
  assert.equal(await run(response(412), Response.json({code:-404})), 'video unavailable');
  assert.equal(await run(response(412), response(412)), pending);
  assert.equal(await probe('https://example.org/', async () => response(412)), 412);
});
test('permanent errors and broken redirects fail', async () => {
  for (const s of [404, 410]) assert.equal(await run(response(s)), s);
  assert.equal(await run(response(301,{location:'/gone'}),response(404)),404);
  assert.equal(verified(await run(response(302,{location:'http://example.org'}))),false);
  assert.equal(verified(await run(response(302))),false);
});
test('temporary errors have a small retry budget', async () => {
  assert.equal(await run(response(503),response(429),response(200)),200);
  assert.equal(await run(response(503),response(503),response(503),response(200)),503);
});
