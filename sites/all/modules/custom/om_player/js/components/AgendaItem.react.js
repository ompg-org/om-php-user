var React = require('react');
var ReactPropTypes = React.PropTypes;
var AgendaActions = require('../actions/AgendaActions');
var classNames = require('classnames');
var Immutable = require('immutable');

var AgendaItem = React.createClass({

  propTypes: {
   agenda: ReactPropTypes.object.isRequired
  },

  /**
   * @return {object}
   */
  render: function() {
    return (
      <li
        className={classNames({
          'active': this.props.agenda.get('active'),
        })}
        key={this.props.agenda.get('id')}>
        <div className="view">
          <label onClick={this._onClick}>
            {this.props.agenda.get('label')}
          </label>
        </div>
      </li>
    );
  },

  _onClick: function() {
    AgendaActions.itemSelected(this.props.agenda.get('id'));
  }

});

module.exports = AgendaItem;
