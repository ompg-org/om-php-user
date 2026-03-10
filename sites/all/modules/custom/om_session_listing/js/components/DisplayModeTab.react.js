import React from 'react';

class DisplayModeTab extends React.Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }
  render() {
    return (
      <li className={this.props.tabClass}>
        <a href="#" className="listTab" onClick={this.handleClick}>{this.props.title}</a>
      </li>
    );
  }
  handleClick(e) {
    e.preventDefault(); 
    this.props.displayTabLoad(this.props.tabId);
  }
}

module.exports = DisplayModeTab;
