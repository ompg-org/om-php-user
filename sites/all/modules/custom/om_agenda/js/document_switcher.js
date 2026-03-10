(function($, Drupal, window, document, undefined) {
  Drupal.behaviors.document_switch = {
    attach : function(context, settings) {
			// console.log('document switcher...');
			$('select#document-selector').on('change', function() {
				if (typeof Drupal.settings.om_agendas.document_options[this.value] != "undefined") {
					if ($(this).find("option:selected").text() === 'Interactive HTML Agenda') {
						$('iframe#document').hide();
						console.log(Drupal.settings.om_agendas);
						$('iframe#interactive-html-agenda').attr('src', Drupal.settings.om_agendas.document_options[this.value]);
						$('iframe#interactive-html-agenda').show();
					} else {
						$('iframe#interactive-html-agenda').hide();
						$('iframe#document').show();
						$('iframe#document').attr('src', Drupal.settings.om_agendas.document_options[this.value]);
					}
				}
			})
    }
  };
})(jQuery, Drupal, this, this.document);
