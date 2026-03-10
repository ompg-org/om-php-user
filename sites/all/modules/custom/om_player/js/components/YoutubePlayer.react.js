var React = require('react');
var ReactPropTypes = React.PropTypes;
var $ = require('jquery');
var AgendaStore = require('../stores/AgendaStore');
var AgendaActions = require('../actions/AgendaActions');
var Immutable = require('immutable');

/**
 * Retrieve the current Agenda data from the AgendaStore
 */
function getPlayerState() {
  return {
    playerData: AgendaStore.playerGetData()
  };
}

var YoutubePlayer = React.createClass({

  getInitialState: function() {
    return getPlayerState();
  },

  propTypes: {
    allAgendas: ReactPropTypes.object,
  },

  componentDidMount: function() {
    AgendaStore.addChangeListener(this._onChange);
  },

  componentWillUnmount: function() {
    AgendaStore.removeChangeListener(this._onChange);
  },

  componentWillReceiveProps: function(nextProps) {
    var self = this;
    if (this.props.allAgendas.size > 0) {
      nextProps.allAgendas.forEach(function(value, key) {
        if (nextProps.allAgendas.get(key).get('active') == true && self.props.allAgendas.get(key).get('active') != true) {
          var seconds = nextProps.allAgendas.get(key).get('seconds_start'); 
          AgendaActions.playerSeek(parseFloat(seconds));
        }
      });
    }
  },

  shouldComponentUpdate: function(nextProps, nextState) {
    if (nextState.playerData.get('seekSeconds')) {
      player.seekTo(parseFloat(nextState.playerData.get('seekSeconds')));
      //Wait for seek to complete before firing off as completed
      setTimeout(function() {
        AgendaActions.playerSeekCompleted();
      }, 0);
    }
    //this component never updates
    return false;
  },

  /**
   * @return {object}
   */
  render: function() {
    return (
      <div id="ytplayer-wrapper">
        <div id="ytplayer"></div>
      </div>
    );
  },

  /**
   * Event handler for 'change' events coming from the AgendaStore
   */
  _onChange: function() {
    this.setState(getPlayerState());
  }

});

module.exports = YoutubePlayer;
