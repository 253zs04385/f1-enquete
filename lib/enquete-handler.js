'use strict';
const pug = require('pug');
const Cookies = require('cookies');
const util = require('./handler-util');
const { teams, drivers } = require('./f1-data');
const { currentThemeKey, votedKey } = require('../config');

// 投票数（サーバのメモリに保存）
const teamVotes = teams.map(() => 0);
const driverVotes = drivers.map(() => 0);

const cookieOptions = { maxAge: 30 * 86400 * 1000, sameSite: 'lax' };

// 現在のテーマを Cookie から取得し、有効期限を延ばして保存し直す
function getCurrentTheme(cookies) {
  const currentTheme = cookies.get(currentThemeKey) || 'light';
  cookies.set(currentThemeKey, currentTheme, cookieOptions);
  return currentTheme;
}

// 票の多い順に並べたランキングを作る
function makeRanking(items, votes) {
  const total = votes.reduce((sum, n) => sum + n, 0);
  const rows = items
    .map((item, i) => ({ ...item, count: votes[i] }))
    .sort((a, b) => b.count - a.count);
  rows.forEach((row) => {
    row.percent = total === 0 ? 0 : Math.round(row.count / total * 100);
  });
  return { rows, total };
}

// 0 以上 max 未満の整数なら数値を、そうでなければ null を返す
function toIndex(value, max) {
  const n = parseInt(value);
  return Number.isInteger(n) && n >= 0 && n < max ? n : null;
}

// 回答ページ（チームとドライバーを 1 ページで選ぶ）
function handleTop(req, res) {
  if (req.method !== 'GET') {
    util.handleBadRequest(req, res);
    return;
  }
  const cookies = new Cookies(req, res);
  const currentTheme = getCurrentTheme(cookies);
  const voted = cookies.get(votedKey) === '1';
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8'
  });
  res.end(pug.renderFile('./views/index.pug', { currentTheme, teams, drivers, voted }));
}

// 投票の受け付け → ランキングへリダイレクト
function handleVote(req, res) {
  if (req.method !== 'POST') {
    util.handleBadRequest(req, res);
    return;
  }
  const cookies = new Cookies(req, res);
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
  }).on('end', () => {
    // 同じブラウザから 2 回目の投票は数えない
    if (cookies.get(votedKey) === '1') {
      handleRedirectResults(req, res);
      return;
    }
    const params = new URLSearchParams(body);
    const team = toIndex(params.get('team'), teams.length);
    const driver = toIndex(params.get('driver'), drivers.length);
    if (team === null || driver === null) {
      util.handleBadRequest(req, res);
      return;
    }
    teamVotes[team]++;
    driverVotes[driver]++;
    console.info(
      `投票されました: team: ${teams[team].name}, driver: ${drivers[driver].name}, ` +
      `remoteAddress: ${req.socket.remoteAddress}`
    );
    cookies.set(votedKey, '1', cookieOptions);
    handleRedirectResults(req, res);
  });
}

// ランキングページ
function handleResults(req, res) {
  if (req.method !== 'GET') {
    util.handleBadRequest(req, res);
    return;
  }
  const cookies = new Cookies(req, res);
  const currentTheme = getCurrentTheme(cookies);
  const voted = cookies.get(votedKey) === '1';
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8'
  });
  res.end(pug.renderFile('./views/results.pug', {
    currentTheme,
    teamRanking: makeRanking(teams, teamVotes),
    driverRanking: makeRanking(drivers, driverVotes),
    voted
  }));
}

function handleRedirectResults(req, res) {
  res.writeHead(303, {
    'Location': '/results'
  });
  res.end();
}

module.exports = {
  handleTop,
  handleVote,
  handleResults,
};
