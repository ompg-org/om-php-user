var React = require('react');
var ReactPropTypes = React.PropTypes;
var $ = require('jquery');
var AgendaActions = require('../actions/AgendaActions');
var AgendaItem = require('./AgendaItem.react');
var YoutubePlayer = require('./YoutubePlayer.react');
var YoutubeSharebar = require('./YoutubeSharebar.react');
var Immutable = require('immutable');

var MainSection = React.createClass({
  propTypes: {
    allAgendas: ReactPropTypes.object.isRequired,
    agendaData: ReactPropTypes.object.isRequired
  },

  componentDidMount: function() {
    AgendaActions.init();
    $(window).on('resize', AgendaActions.playerResize);
  },

  /**
   * @return {object}
   */
  render: function() {
    // This section should be hidden by default
    // and shown when there are agendas.
    if (Object.keys(this.props.allAgendas).length < 1) {
      return null;
    }

    var agendas = Immutable.List();

    this.props.allAgendas.forEach(function(value, key) {
      agendas = agendas.push(<AgendaItem key={key} agenda={value} />);
    });

    var agendaStyle = {
      height: this.props.agendaData.get('height')
    };

    //kludge
    $('#session-video-embed-tray').css('width', '95%');
    return (
      <div id="yt-wrapper">
        <div id="yt-agenda" className="clearfix">
          <div id="player-main">
            <YoutubePlayer
              allAgendas={this.props.allAgendas}
            />
          </div>
          <div id="agenda-main" style={agendaStyle}>
            <ul id="agenda-list">{agendas}</ul>
          </div>
        </div>
        <div id="share-main" className="embed-tray">
          <YoutubeSharebar />
        </div>
      </div>
    );
  }

});

module.exports = MainSection;
