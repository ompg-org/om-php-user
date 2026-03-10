import React from 'react';
import ListTab from './ListTab.react';

class TabBar extends React.Component {
  render() {
    if (this.props.tabs.results.length > 0) {
      var options = [];
      var defaultValue = false;
      for (var i=0; i < this.props.tabs.results.length; i++) {
        if (this.props.tabs.results[i].id == this.props.activeTab) {
          options.push(<ListTab tabClass="active" tabId={this.props.tabs.results[i].id} key={this.props.tabs.results[i].id} tabLoad={this.props.tabLoad} title={this.props.tabs.results[i].label} />);
        }
        else {
          options.push(<ListTab tabClass="inactive" tabId={this.props.tabs.results[i].id} key={this.props.tabs.results[i].id} tabLoad={this.props.tabLoad} title={this.props.tabs.results[i].label} />);
        }
      }

      return (
        <ul className="tab-bar nav nav-pills clearfix">
          {options}
        </ul>
      );
    }
    else {
      return ('');
    }
  }
}

module.exports = TabBar;
