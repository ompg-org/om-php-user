var AppDispatcher = require('../dispatcher/AppDispatcher');
var EventEmitter = require('events').EventEmitter;
var AgendaConstants = require('../constants/AgendaConstants');
var assign = require('object-assign');
var OMPGovAPIUtils = require('../utils/OMPGovAPIUtils');
var $ = require('jquery');
var Immutable = require('immutable');
var moment = require('moment');

var CHANGE_EVENT = 'change';

var _agendas = Immutable.OrderedMap();
var _playerData = Immutable.Map({
  seekSeconds: false 
});
var _agendaData = Immutable.Map({
  height: 338,
  state: 'loading'
});
var _shareData = Immutable.Map({
  open: false,
  width: 420,
  height: 305,
  inpoint: '',
  outpoint: '',
  tab: 'link'
});

/**
 * Populate all agenda items
 */
function init() {
  OMPGovAPIUtils.getAllAgendas();
}

function load(data) {
  $.each( data, function( key, val ) {
    if (val.seconds_start == Drupal.settings.om_youtube.embedInPoint) {
      var activeVal = true;
    }
    else {
      var activeVal = false;
    }
   _agendas = _agendas.set(val.id, Immutable.Map({
      id: val.id,
      active: activeVal,
      label: val.body,
      seconds_start: val.seconds_start
    }));
  });
}

function select(id) {
  if (typeof id != 'undefined') {
    _agendas.forEach(function(value, key) {
      if (_agendas.get(key).get('active') == true) {
        var inactive = _agendas.get(key);
        inactive = inactive.set('active', false);
        _agendas = _agendas.set(key, inactive);
      }
    });
    var active = _agendas.get(id);
    active = active.set('active', true);
    _agendas = _agendas.set(id, active);
  }
}

function playerLoadInfo() {
  if (typeof Drupal.settings.om_youtube.embedOutPoint == 'undefined') {
    var outPoint = moment().startOf('day').seconds(Math.ceil(player.getDuration())).format('H:mm:ss');
  }
  else {
    var outPoint = moment().startOf('day').seconds(Drupal.settings.om_youtube.embedOutPoint).format('H:mm:ss');
  }

  if (typeof Drupal.settings.om_youtube.embedInPoint == 'undefined') {
    var inPoint = moment().startOf('day').seconds(1).format('H:mm:ss');
  }
  else {
    var inPoint = moment().startOf('day').seconds(Drupal.settings.om_youtube.embedInPoint).format('H:mm:ss');
  }

  _shareData = _shareData.set('outpoint', outPoint);
  _shareData = _shareData.set('inpoint', inPoint);
  $("input.in-point").val(inPoint); 
  $("input.out-point").val(outPoint); 

  var height = $("#player-main").height(); 
  _agendaData = _agendaData.set('height', height); 
  _agendaData = _agendaData.set('state', 'ready');
}

function playerResize() {
  var height = $("#player-main").height(); 
  _agendaData = _agendaData.set('height', height); 
  _agendaData = _agendaData.set('state', 'ready');
}

function playerSeek(seconds) {
  _playerData = _playerData.set('seekSeconds', seconds);  
}

function playerResetSeek() {
  _playerData = _playerData.set('seekSeconds', false);
}

function shareToggleStatus() {
  if (_shareData.get('open')) {
    _shareData = _shareData.set('open', false);
  }
  else {
    _shareData = _shareData.set('open', true);
  }
}

function shareSetHeight(height) {
  _shareData = _shareData.set('height', height);
}

function shareSetWidth(width) {
  _shareData = _shareData.set('width', width);
}

function shareSetInPoint(inpoint) {
  _shareData = _shareData.set('inpoint', inpoint);
}

function shareSetOutPoint(outpoint) {
  _shareData = _shareData.set('outpoint', outpoint);
}

function shareSetTab(tab) {
  _shareData = _shareData.set('tab', tab);
}

var AgendaStore = assign({}, EventEmitter.prototype, {

  /**
   * Get the entire collection of Agendas.
   * @return {object}
   */
  getAll: function() {
    return _agendas;
  },

  /**
   * Get the entire collection of Agendas.
   * @return {object}
   */
  getAgendaData: function() {
    return _agendaData;
  },

  /**
   * Get player data.
   * @return {object}
   */
  playerGetData: function() {
    return _playerData;
  },

  /**
   * Get Sharebar Info.
   * @return {object}
   */
  getShareInfo: function() {
    return _shareData;
  },

  emitChange: function() {
    this.emit(CHANGE_EVENT);
  },

  /**
   * @param {function} callback
   */
  addChangeListener: function(callback) {
    this.on(CHANGE_EVENT, callback);
  },

  /**
   * @param {function} callback
   */
  removeChangeListener: function(callback) {
    this.removeListener(CHANGE_EVENT, callback);
  }
});

// Register callback to handle all updates
AppDispatcher.register(function(action) {

  switch(action.actionType) {
    case AgendaConstants.AGENDA_INIT:
      init();
      break;

    case AgendaConstants.AGENDA_RECEIVE:
      load(action.data);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.AGENDA_SELECTED:
      select(action.id);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.PLAYER_READY:
      playerLoadInfo();
      AgendaStore.emitChange();
      break;
    case AgendaConstants.PLAYER_RESIZE:
      playerResize();
      AgendaStore.emitChange();
      break;

    case AgendaConstants.PLAYER_SEEK:
      playerSeek(action.seconds);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.PLAYER_SEEK_COMPLETE:
      playerResetSeek();
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_TOGGLE:
      shareToggleStatus();
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_HEIGHT:
      shareSetHeight(action.height);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_WIDTH:
      shareSetWidth(action.width);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_INPOINT:
      shareSetInPoint(action.inpoint);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_OUTPOINT:
      shareSetOutPoint(action.outpoint);
      AgendaStore.emitChange();
      break;

    case AgendaConstants.SHARE_TAB:
      shareSetTab(action.tab);
      AgendaStore.emitChange();
      break;

    default:
      // no op
  }
});

module.exports = AgendaStore;
