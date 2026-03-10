import React, { propTypes } from 'react';

class TableCellComponent extends React.Component {
  constructor(props) {
    super(props);
    this.props.classes = [];
  }
  render() {
    if (typeof this.props.classes === "undefined") {
      this.props.classes = [];
    }
    if (this.props.type == 'header') {
      return <th className={ 'header-cell ' + this.props.classes.join(' ') }>{ this.props.children || this.props.value }</th>;
    }
    else {
      return <td className={ 'cell ' + this.props.classes.join(' ') }>{ this.props.children || this.props.value }</td>;
    }
  }
}

TableCellComponent.propTypes = {
  type: React.PropTypes.string,
  className: React.PropTypes.array,
  childen: React.PropTypes.element,
  value: React.PropTypes.string
};

export default TableCellComponent;
