
var React = require('react');
var ReactPropTypes = React.PropTypes;
var $ = require('jquery');
var AgendaStore = require('../stores/AgendaStore');
var AgendaActions = require('../actions/AgendaActions');
var Immutable = require('immutable');
var classNames = require('classnames');
var moment = require('moment');

import DownloadArchiveLink from './DownloadArchiveLink.react';


/**
 * Retrieve the current Agenda data from the AgendaStore
 */
function getShareState() {
  var http = location.protocol;
  var slashes = http.concat("//");
  var host = slashes.concat(window.location.hostname);
  var url = host+Drupal.settings.basePath+'sessions/'+Drupal.settings.om_youtube.currentNid;
  var embedUrl = host+Drupal.settings.basePath+'embed/sessions/'+Drupal.settings.om_youtube.currentNid;
  var omArchive = Drupal.settings.om_archive;


  var shareState = {shareData: AgendaStore.getShareInfo()};
  var inpointFriendly = (shareState.shareData.get('inpoint') == '' ? 'undefined' : shareState.shareData.get('inpoint'));
  var outpointFriendly = (shareState.shareData.get('outpoint') == '' ? 'undefined' : shareState.shareData.get('outpoint'));
  var inpoint = moment.duration(inpointFriendly).asSeconds();
  var outpoint = moment.duration(outpointFriendly).asSeconds();

  var embed = "<iframe width='"+shareState.shareData.get('width')+"' height='"+shareState.shareData.get('height')+"' frameborder='0' scrolling='no' src='"+embedUrl+"?embedInPoint="+inpoint+"&embedOutPoint="+outpoint+"&shareMethod=embed'></iframe>";
  shareState.shareData = shareState.shareData.set('embed', embed);

  var link = url+"?embedInPoint="+inpoint+"&embedOutPoint="+outpoint+"&shareMethod=link";
  shareState.shareData = shareState.shareData.set('link', link);

  shareState.shareData = shareState.shareData.set('showHideLabel', (shareState.shareData.get('open') == true ? "- Hide" : "+ Share"));

  shareState.shareData = shareState.shareData.set('omArchive', omArchive);


  return shareState;
}

var YoutubeSharebar = React.createClass({

  //player.seekTo(nextProps.allAgendas.get(key).get('start'));
  getInitialState: function() {
    return getShareState();
  },

  componentDidMount: function() {
    AgendaStore.addChangeListener(this._onChange);
  },

  componentWillUnmount: function() {
    AgendaStore.removeChangeListener(this._onChange);
  },

  /**
   * @return {object}
   */
  render: function() {
    var shareLinkClass = 'inactive';
    var embedLinkClass = 'inactive';
    if (this.state.shareData.get('tab') == 'link') {
      shareLinkClass = 'active';
    } else if (this.state.shareData.get('tab') == 'embed') {
      embedLinkClass = 'active';
    }

    var archiveLink = this.state.shareData.get('omArchive');
    var archiveButton;

    if (archiveLink) {
      archiveButton =   <DownloadArchiveLink url={ archiveLink }  /> ;
    }

    return (
      <div id="ytplayer-sharebar">

        { archiveButton }

        <div 
          className={classNames(
            'inner',
            {'open': this.state.shareData.get('open')},
            { [`tab-${this.state.shareData.get('tab')}`]: true }
          )}
        >
          <ul className="tab-bar nav nav-pills clearfix">
            <li className={shareLinkClass}><a href="#" className="listTab" onClick={(e)=>{this._tabChange(e, 'link')}}>Share</a></li>
            <li className={embedLinkClass}><a href="#" className="listTab" onClick={(e)=>{this._tabChange(e, 'embed')}}>Embed</a></li>
          </ul>

          <form className="clearfix">
            <div className="social-buttons">
              <div className="share-btn facebook" data-href={this.state.shareData.get('link')} data-layout="button" data-size="large" data-mobile-iframe="true"><a className="fb-xfbml-parse-ignore" target="_blank" href={"https://www.facebook.com/sharer/sharer.php?u="+this.state.shareData.get('link')+"&amp;src=sdkpreparse"} onClick={(e)=>{this._socialClick(e)}}><i className="fa fa-facebook"></i></a></div>
              <div className="share-btn twitter"><a target="_blank" href={"https://twitter.com/intent/tweet?url="+this.state.shareData.get('link')} onClick={this._socialClick}><i className="fa fa-twitter"></i></a></div>
            </div>
            <div className="link">
              <input type="text" className="facebook" name="facebookLink" value={this.state.shareData.get('link')}/>
            </div>
            <div className="embed">
              <input type="text" className="embed" name="embed" value={this.state.shareData.get('embed')}/>
            </div>
            <div className="start-end">
              <div className="start">
                <label htmlFor="embedInPoint" onClick={this._setInPoint} className="in-point">Start at:</label>
                <input type="text" className="in-point" name="embedInPoint" onBlur={this._inPointChange} defaultValue={this.state.shareData.get('inpoint')}/> 
              </div>
              <div className="end">
                <label htmlFor="embedOutPoint" onClick={this._setOutPoint} className="out-point">End at:</label>
                <input type="text" className="out-point" name="embedOutPoint" onBlur={this._outPointChange} defaultValue={this.state.shareData.get('outpoint')}/> 
              </div>
              <div className="se-help">To share a specific segment set the start (and optionally end) time/s above. You can grab the current time from the player by clicking the start at or end at links -- or type it in manually in the format hh:mm:ss (hours:minutes:seconds).</div>
            </div>
            <div className="width-height">
              <div className="width">
                <label htmlFor="width" className="width">Width:</label>
                <input type="number" className="width" name="width" onBlur={this._widthChange} defaultValue={this.state.shareData.get('width')}/> 
              </div>
              <div className="height">
                <label htmlFor="height" className="height">Height:</label>
                <input type="number" className="height" name="height" onBlur={this._heightChange} defaultValue={this.state.shareData.get('height')}/> 
              </div>
            </div>
          </form>
        </div>
        <div className="share-show-hide" onClick={this._showHideClick}>{this.state.shareData.get('showHideLabel')}</div>
      </div>
    );
  },

  _showHideClick: function() {
    AgendaActions.shareShowHideClicked();
  },
  _widthChange: function(event) {
    AgendaActions.shareWidthChanged(event.target.value);
  },
  _heightChange: function(event) {
    AgendaActions.shareHeightChanged(event.target.value);
  },
  _setInPoint: function() {
    var currentTime = player.getCurrentTime();
    currentTime = Math.floor(currentTime);
    var friendlyTime = moment().startOf('day').seconds(currentTime).format('H:mm:ss');
    $("input.in-point").val(friendlyTime); 
    AgendaActions.shareInPointChanged(friendlyTime);
  },
  _setOutPoint: function() {
    var currentTime = player.getCurrentTime();
    currentTime = Math.floor(currentTime);
    var friendlyTime = moment().startOf('day').seconds(currentTime).format('H:mm:ss');
    $("input.out-point").val(friendlyTime); 
    AgendaActions.shareOutPointChanged(friendlyTime);
  },
  _inPointChange: function(event) {
    AgendaActions.shareInPointChanged(event.target.value);
  },
  _outPointChange: function(event) {
    AgendaActions.shareOutPointChanged(event.target.value);
  },
  _tabChange: function(e, tab_id) {
    e.preventDefault(); 
    AgendaActions.shareTabChanged(tab_id);
  },
  _socialClick: function(e) {
    window.open(e.target.href, '', 'menubar=no,toolbar=no,resizable=yes,scrollbars=yes,height=442,width=600');
    return false;
  },

  /**
   * Event handler for 'change' events coming from the AgendaStore
   */
  _onChange: function() {
    this.setState(getShareState());
  }

});

module.exports = YoutubeSharebar;
