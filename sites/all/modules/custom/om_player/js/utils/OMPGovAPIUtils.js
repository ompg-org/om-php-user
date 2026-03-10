var AgendaActions = require('../actions/AgendaActions');
var $ = require('jquery');

module.exports = {

  getAllAgendas: function() {
    var http = location.protocol;
    var slashes = http.concat("//");
    var host = slashes.concat(window.location.hostname);
    var url = host+Drupal.settings.basePath+'/api-cache/session/'+Drupal.settings.om_youtube.currentNid+'/cuepoints';
    $.ajax({
      url: url,
      type: 'get',
      data: {
        status: 1,
        isChild: 'false',
        hasStartTime: 'true' 
      },
      success: function(data) {
        AgendaActions.receiveAgendas(data.results);
      },
      error: function(xhr, status, err) {
        AgendaActions.receiveError(err);
      }
    });
  }

};
