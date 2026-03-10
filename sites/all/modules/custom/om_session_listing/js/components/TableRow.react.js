import React from 'react';

class RowComponent extends React.Component {
  constructor(props) {
    super(props);
    this.props.classes = [];
  }
  render() {
    if (typeof this.props.classes === "undefined") {
      this.props.classes = [];
    }
    if (this.props.type == 'header') {
      return <thead className={ 'header' + this.props.classes.join(' ') }>{ this.props.children }</thead>;
    }
    else {
      return <tr className={ 'row' + this.props.classes.join(' ') }> { this.props.children }</tr>;
    }
  }
}

RowComponent.propTypes = {
  type: React.PropTypes.string,
  children: React.PropTypes.element,
  classes: React.PropTypes.array
};

export default RowComponent;
