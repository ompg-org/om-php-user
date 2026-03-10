import React from 'react';

class LoadingSpinner extends React.Component {
  render() {
    return (
      <div className="pre-loader">
        <img src="/sites/all/modules/custom/om_session_listing/images/preloader.svg" />
      </div>
    );
  }
}

module.exports = LoadingSpinner;
