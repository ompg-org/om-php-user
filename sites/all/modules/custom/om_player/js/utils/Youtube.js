var AgendaActions = require('../actions/AgendaActions');

// 2. This code loads the IFrame Player API code asynchronously.
var tag = document.createElement('script');

tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// 3. This function creates an <iframe> (and YouTube player)
//    after the API code downloads.
window.player;

//wake up pantheon
window.onYouTubeIframeAPIReady=function() {
  window.player = new YT.Player('ytplayer', {
    playerVars: {
      modestBranding: true,
      showinfo: 0,
      rel: 0
    },
    height: Drupal.settings.om_youtube.height,
    width: Drupal.settings.om_youtube.width,
    videoId: Drupal.settings.om_youtube.youtube_id,
    events: {
      'onReady': onPlayerReady,
      'onStateChange': onPlayerStateChange
    }
  });
}

// 4. The API will call this function when the video player is ready.
window.onPlayerReady=function(event) {
  AgendaActions.playerReady();
  if (typeof Drupal.settings.om_youtube.embedInPoint != 'undefined') {
    AgendaActions.playerSeek(Drupal.settings.om_youtube.embedInPoint);
  }
}

// The API calls this function when the player's state changes.
window.onPlayerStateChange=function(event) {
  if (typeof Drupal.settings.om_youtube.embedOutPoint != 'undefined') {
    var time, rate, remainingTime, stopPlayTimer;
    var stopPlayAt = Drupal.settings.om_youtube.embedOutPoint;
    if (event.data == YT.PlayerState.PLAYING) {
      time = player.getCurrentTime();
      // Add .4 of a second to the time in case it's close to the current time
      // (The API kept returning ~9.7 when hitting play after stopping at 10s)
      if (time + .4 < stopPlayAt) {
        rate = player.getPlaybackRate();
        remainingTime = (stopPlayAt - time) / rate;
        stopPlayTimer = setTimeout(pauseVideo, remainingTime * 1000);
        Drupal.settings.om_youtube.embedOutPoint = null;
      }
    }
  }
}

window.pauseVideo=function() {
  player.pauseVideo();
}
