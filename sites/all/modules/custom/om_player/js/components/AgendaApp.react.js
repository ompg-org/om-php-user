/**
 * This component operates as a "Controller-View".  It listens for changes in
 * the AgendaStore and passes the new data to its children.
 */

var MainSection = require('./MainSection.react');
var React = require('react');
var AgendaStore = require('../stores/AgendaStore');
var AgendaActions = require('../actions/AgendaActions');
var Immutable = require('immutable');

/**
 * Retrieve the current Agenda data from the AgendaStore
 */
function getAgendaState() {
  return {
    allAgendas: AgendaStore.getAll(),
    agendaData: AgendaStore.getAgendaData()
  };
}

var AgendaApp = React.createClass({

  getInitialState: function() {
    return getAgendaState();
  },

  componentDidMount: function() {
    AgendaStore.addChangeListener(this._onChange);
    AgendaActions.init();
  },

  componentWillUnmount: function() {
    AgendaStore.removeChangeListener(this._onChange);
  },

  /**
   * @return {object}
   */
  render: function() {
    return (
      <div>
        <MainSection
          allAgendas={this.state.allAgendas}
          agendaData={this.state.agendaData}
        />
      </div>
    );
  },

  /**
   * Event handler for 'change' events coming from the AgendaStore
   */
  _onChange: function() {
    this.setState(getAgendaState());
  }

});

module.exports = AgendaApp;
