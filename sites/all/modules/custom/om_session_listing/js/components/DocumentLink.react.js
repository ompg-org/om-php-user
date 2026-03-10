import React from 'react';

class DocumentLink extends React.Component {
  render() {
    return (
      <a href={this.props.url} target="_blank" className={"doc-link "+this.props.rowClass}>{this.props.label}</a>
    );
  }
}

module.exports = DocumentLink;
