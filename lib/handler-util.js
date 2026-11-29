'use strict';
const fs = require('node:fs');
const Cookies = require('cookies');
const { currentThemeKey } = require('../config');

// ライトモードとダークモードを切り替えて、元のページに戻す
function handleChangeTheme(req, res) {
  const cookies = new Cookies(req, res);
  const currentTheme = (cookies.get(currentThemeKey) !== 'light' ? 'light' : 'dark');
  cookies.set(currentThemeKey, currentTheme, { maxAge: 30 * 86400 * 1000, sameSite: 'lax' });
  res.writeHead(303, {
    'Location': backPath(req)
  });
  res.end();
}

// 切り替え前に見ていたページのパス（このアプリのページでなければトップ）
function backPath(req) {
  try {
    const path = new URL(req.headers.referer).pathname;
    return path === '/results' ? '/results' : '/';
  } catch (e) {
    return '/';
  }
}

function handleStyleCssFile(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/css'
  });
  const file = fs.readFileSync('./public/style.css');
  res.end(file);
}

function handleNotFound(req, res) {
  res.writeHead(404, {
    'Content-Type': 'text/html; charset=utf-8'
  });
  res.write('<p>ページがみつかりません</p>');
  res.write('<p><a href="/">F1 推しアンケート</a></p>');
  res.end();
}

function handleBadRequest(req, res) {
  res.writeHead(400, {
    'Content-Type': 'text/plain; charset=utf-8'
  });
  res.end('未対応のリクエストです');
}

module.exports = {
  handleChangeTheme,
  handleStyleCssFile,
  handleNotFound,
  handleBadRequest,
};
