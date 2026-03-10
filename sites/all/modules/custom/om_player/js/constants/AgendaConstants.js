/*
 * Copyright (c) 2014-2015, Facebook, Inc.
 * All rights reserved.
 *
 * This source code is licensed under the BSD-style license found in the
 * LICENSE file in the root directory of this source tree. An additional grant
 * of patent rights can be found in the PATENTS file in the same directory.
 *
 * AgendaConstants
 */

var keyMirror = require('keymirror');

module.exports = keyMirror({
  AGENDA_INIT: null,
  AGENDA_LOAD: null,
  AGENDA_RECEIVE: null,
  PLAYER_READY: null,
  PLAYER_RESIZE: null,
  PLAYER_SEEK: null,
  PLAYER_SEEK_COMPLETE: null,
  SHARE_TOGGLE: null,
  SHARE_HEIGHT: null,
  SHARE_WIDTH: null,
  SHARE_INPOINT: null,
  SHARE_OUTPOINT: null,
  SHARE_TAB: null
});
