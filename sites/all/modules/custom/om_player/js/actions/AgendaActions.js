/*
 * Copyright (c) 2014-2015, Facebook, Inc.
 * All rights reserved.
 *
 * This source code is licensed under the BSD-style license found in the
 * LICENSE file in the root directory of this source tree. An additional grant
 * of patent rights can be found in the PATENTS file in the same directory.
 *
 * AgendaActions
 */

var AppDispatcher = require('../dispatcher/AppDispatcher');
var AgendaConstants = require('../constants/AgendaConstants');

var AgendaActions = {

  /**
   * Instantiate all agenda items
   */
  init: function() {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.AGENDA_INIT
    });
  },

  /**
   * Agenda items have arrived from an external source
   */
  receiveAgendas: function(data) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.AGENDA_RECEIVE,
      data: data
    });
  },

  /**
   * Agenda item has been selected (clicked)
   */
  itemSelected: function(id) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.AGENDA_SELECTED,
      id: id
    });
  },

  /**
   * Youtube player is locked and ready
   */
  playerReady: function() {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.PLAYER_READY
    });
  },

  playerResize: function() {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.PLAYER_RESIZE
    });
  },

  playerSeek: function(seconds) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.PLAYER_SEEK,
      seconds: seconds
    });
  },
  
  playerSeekCompleted: function() {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.PLAYER_SEEK_COMPLETE
    });
  },

  shareShowHideClicked: function() {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_TOGGLE
    });
  },

  shareHeightChanged: function(height) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_HEIGHT,
      height: height
    });
  },

  shareWidthChanged: function(width) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_WIDTH,
      width: width
    });
  },

  shareInPointChanged: function(inpoint) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_INPOINT,
      inpoint: inpoint 
    });
  },

  shareOutPointChanged: function(outpoint) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_OUTPOINT,
      outpoint: outpoint 
    });
  },

  shareTabChanged: function(tab) {
    AppDispatcher.dispatch({
      actionType: AgendaConstants.SHARE_TAB,
      tab: tab 
    });
  },

  receiveError: function(error) {
    console.log(error);
    AppDispatcher.dispatch({
      actionType: AgendaConstants.ERROR,
      outpoint: error 
    });
  }

};

module.exports = AgendaActions;
