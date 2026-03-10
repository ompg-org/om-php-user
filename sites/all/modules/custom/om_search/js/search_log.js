(function($, Drupal, window, document, undefined) {
  Drupal.behaviors.search_log = {
    attach : function(context, settings) {
      $('a.search-link').click(function(event) {
        event.preventDefault();
        var linkData = $(this).data();
        var link = $(this);

        $.post(Drupal.settings.om_search.api, 
          {
            'site_id': Drupal.settings.om_search.site_id, 
            'session_id': linkData.sessionid,
            'result_type': linkData.type,
            'result_id': linkData.typeId,
            'search': Drupal.settings.om_search.search
          }, function() {
            window.location.href = link.attr('href');
          }
        ).fail(function() {
          window.location.href = link.attr('href');
        });
      });
    }
  };
})(jQuery, Drupal, this, this.document);
