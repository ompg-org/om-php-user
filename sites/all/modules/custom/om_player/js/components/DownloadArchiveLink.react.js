import React from 'react';

class DownloadArchiveLink extends React.Component {
  render() {
    return (
      <a href={"https://archive.org/details/"+this.props.url} target="_blank" className={"btn-download"}><i className="fa fa-download" aria-hidden="true"></i>Download at Archive.org</a>
    );
  }
}

module.exports = DownloadArchiveLink;
