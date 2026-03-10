import React from 'react';
import Cell from './TableCell.react';

class LinkCell extends React.PureComponent {
  render() {
    var linkQuery = '';
    var linkQueryEntries = [];
    var linkTarget = '_self';
    var summary = '';

    //pass along query arguments so subsequent pages can link back correctly
    if (Drupal.settings.om_session_listing.display_mode != 'category') {
      linkQueryEntries.push('display_mode='+Drupal.settings.om_session_listing.display_mode); 
    }
    if (Drupal.settings.om_session_listing.default_tab != 0) {
      linkQueryEntries.push('default_tab='+Drupal.settings.om_session_listing.default_tab);
    }
    if (Drupal.settings.om_session_listing.category) {
      linkQueryEntries.push('category='+Drupal.settings.om_session_listing.category); 
    }

    if (linkQueryEntries.length > 0) {
      linkQuery = '?'+linkQueryEntries.join('&');
    }
    
    if (Drupal.settings.om_session_listing.links_new_tab) {
      linkTarget = '_blank';
    }

    if (Drupal.settings.om_session_listing.summaries && typeof this.props.summary != "undefined") {
      summary = <div className="summary" dangerouslySetInnerHTML={{__html: this.props.summary }} />
    }

    return (
      <Cell>
        <a href={ this.props.urlFinal+linkQuery } target={ linkTarget }>{ this.props.title }</a>
        { summary }
      </Cell>
    );
  }
}

module.exports = LinkCell;
