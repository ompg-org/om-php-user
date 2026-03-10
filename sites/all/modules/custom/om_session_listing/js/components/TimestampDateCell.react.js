import React from 'react';
import Cell from './TableCell.react';
import moment from 'moment-timezone'

class TimestampDateCell extends React.PureComponent {
  render() {
    //moment.tz.guess();                                                                                                             
    moment.tz.setDefault("America/Denver");
    var date = moment.unix(this.props.date).format('dddd, MM/DD/YYYY');

    return (
      <Cell>
        { date }
      </Cell>
    );
  }
};

module.exports = TimestampDateCell; 
