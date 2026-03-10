var ReactDOM = require('react-dom');
var AgendaApp = require('./components/AgendaApp.react');
var $ = require('jquery');

  Drupal.behaviors.agendaapp = {
    attach : function(context) {

      //kludge
      $('.node div.field-name-field-om-show-video').removeClass('field-name-field-om-show-video');

      var Youtube = require('./utils/Youtube');

      ReactDOM.render(
        <AgendaApp />,
        document.getElementById('agenda')
      );
    }
  };


