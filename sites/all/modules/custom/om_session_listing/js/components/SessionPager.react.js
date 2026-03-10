import React from 'react';
import { Link } from 'react-router'

class SessionPager extends React.Component {
  render() {
    if (this.props.totalSize > 10) {
      var pages = [];
      var numberPages = this.props.totalSize / 10;
      var startPage = 1;

      numberPages = Math.ceil(numberPages);
      if (parseInt(this.props.currentPage) > 5) {
        startPage = parseInt(this.props.currentPage) - 4; 
      }

      var endPage = startPage + 9;
      if (endPage > numberPages) {
        endPage = numberPages;
      }
      
      if (parseInt(this.props.currentPage) >= 1) {
        var nextPage = parseInt(this.props.currentPage) + 1;
      }
      else {
        var nextPage = 2;
      }
      var prevPage = parseInt(this.props.currentPage) - 1;
      var lastPage = numberPages - 1;

      var displayPath = '/';
      var pathArray = window.location.pathname.split( '/' );
      if (pathArray[1] == 'embed' && pathArray[2] == 'full') {
        displayPath = '/embed/full/';
      }
      else if (pathArray[1] == 'embed' && pathArray[2] == 'listing') {
        displayPath = '/embed/listing/';
      }

      
      if (parseInt(this.props.currentPage) > 1) {
        pages.push(<li><Link to={displayPath+"pages/1"}>&laquo; first</Link></li>);
        pages.push(<li><Link to={displayPath+"pages/"+prevPage}>{"< previous"}</Link></li>);
      }
      for (var i=startPage; i <= endPage; i++) {
        pages.push(<li><Link to={displayPath+"pages/"+i} activeClassName="active">{i}</Link></li>);
      }
      pages.push(<li>...</li>);
      
      if (endPage < numberPages) {
        pages.push(<li><Link to={displayPath+"pages/"+nextPage}>{"next >"}</Link></li>);
        pages.push(<li><Link to={displayPath+"pages/"+lastPage}>last &raquo;</Link></li>);
      }
    }
    return (
      <div id="pager" className="clearfix">
        <ul>
          {pages}
        </ul>
      </div>
    )
  }
}

export default SessionPager;
