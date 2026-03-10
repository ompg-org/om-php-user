import React from 'react';
import DisplayModeTab from './DisplayModeTab.react';

class DisplayModeBar extends React.Component {
  render() {
    if (this.props.tabs.results.length > 0 && this.props.switcherOn) {
      var tabs = [];
      for (var i=0; i < this.props.tabs.results.length; i++) {
        if (this.props.tabs.results[i].id == this.props.activeDisplayTab) {
          tabs.push(<DisplayModeTab tabClass="active" tabId={this.props.tabs.results[i].id} key={this.props.tabs.results[i].id} displayTabLoad={this.props.displayTabLoad} title={this.props.tabs.results[i].label} />);
        }
        else {
          tabs.push(<DisplayModeTab tabClass="inactive" tabId={this.props.tabs.results[i].id} key={this.props.tabs.results[i].id} displayTabLoad={this.props.displayTabLoad} title={this.props.tabs.results[i].label} />);
        }
      }
      return (
        <ul className="display-mode-bar nav nav-pills clearfix">
          {tabs}
        </ul>
      );
    }
    else {
      return null;
    }
  }
}

module.exports = DisplayModeBar;
