(function($, Drupal, window, document, undefined) {
  Drupal.behaviors.search_tabs = {
    attach : function(context, settings) {
      if (typeof Drupal.settings.om_search !== 'undefined') {
        Drupal.settings.om_search.session_ids.forEach(function(element) {
          var tabId = '#search-tabs-'+element;
          $(tabId).tabs();
        });
      }
    }
  };
})(jQuery, Drupal, this, this.document);
