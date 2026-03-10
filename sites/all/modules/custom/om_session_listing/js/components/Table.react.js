import React from 'react';

class TableComponent extends React.Component {
  render() {
    return <table className="dynamic-table">{ this.props.children }</table>;
  }
}

TableComponent.propTypes = {
  children: React.PropTypes.element
};

export default TableComponent;
