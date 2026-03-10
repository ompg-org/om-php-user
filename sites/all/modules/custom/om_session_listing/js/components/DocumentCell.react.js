import React from 'react';
import DocumentLink from './DocumentLink.react';
import Cell from './TableCell.react';

class DocumentCell extends React.PureComponent {
  render() {
    var docLinks = Array();
    if (typeof this.props.documents !== "undefined") {
      //identify exclusions
      var has_attached_agenda = false;
      var has_attached_minutes = false;
      for (var i=0; i < this.props.documents.length; i++) {
        switch (this.props.documents[i].type_id) {
          case "1":
            has_attached_agenda = true;
            break;
          case "4":
            has_attached_minutes = true;
            break;
        }
      }

      for (var i=0; i < this.props.documents.length; i++) {
        //only list one copy of agenda, choose PDF first
        if (this.props.documents[i].type_id == 14 && has_attached_agenda) {
          continue;
        }
        //only list one copy of minutes, choose PDF first
        if (this.props.documents[i].type_id == 16 && has_attached_minutes) {
          continue;
        }
        //do not show agenda item attachments
        if (this.props.documents[i].type_id == 15) {
          continue;
        }
        var linkClass = 'odd';
        if (i % 2 == 0) {
          linkClass = 'even';
        }
        if (i === 0) {
          linkClass = linkClass + ' first';
        }
        if ((i+1) >= this.props.documents.length && !this.props.archive_id) {
          linkClass = linkClass + ' last';
        }
        
        var docLabel = this.props.documents[i].type;
        if (this.props.documents[i].type_id == 14) {
          docLabel = "Agenda";
        }
        if (this.props.documents[i].type_id == 16) {
          docLabel = "Minutes";
        }
        if (this.props.documents[i].type == 'Other' && this.props.documents[i].label) {
          docLabel = this.props.documents[i].label;
        }
        if (this.props.documents[i].url) {
          docLinks.push( <DocumentLink url={ this.props.documents[i].url } rowClass={linkClass} label={ docLabel } key={ this.props.documents[i].id } /> );
        }
      }
      if (this.props.archive_id) {
        var archive_url = "https://archive.org/details/" + this.props.archive_id;
        var linkClass = 'odd';
        var row_num = i++;
        if (row_num % 2 == 0) {
          linkClass = 'even';
        }
        linkClass = linkClass + ' last';
        var docLabel = "Download at Archive.org";
        docLinks.push( <DocumentLink url={ archive_url } rowClass={linkClass} label={docLabel} /> ); 
      }
    }
    return (
      <Cell>
        { docLinks }
      </Cell>
    );
  }
}

module.exports = DocumentCell;
