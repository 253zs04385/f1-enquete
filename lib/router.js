'use strict';
const enqueteHandler = require('./enquete-handler');
const util = require('./handler-util');

function route(req, res) {
  switch (req.url) {
    case '/':
      enqueteHandler.handleTop(req, res);
      break;
    case '/vote':
      enqueteHandler.handleVote(req, res);
      break;
    case '/results':
      enqueteHandler.handleResults(req, res);
      break;
    case '/changeTheme':
      util.handleChangeTheme(req, res);
      break;
    case '/style.css':
      util.handleStyleCssFile(req, res);
      break;
    default:
      util.handleNotFound(req, res);
      break;
  }
}

module.exports = {
  route,
};
