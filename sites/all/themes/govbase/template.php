<?php
/**
 * Theme includes
 */
$theme_path = drupal_get_path('theme', 'govbase');
require_once($theme_path . '/includes/base.inc');
require_once($theme_path . '/includes/components.inc');

function govbase_theme($existing, $type, $theme, $path) {
  $path = drupal_get_path('theme', 'govbase');
  return array(
    'om_search_results' => array(
      'template' => 'om_search_results',
      'path' => $path .'/templates/components',
      'type' => 'theme',
      'variables' => array(
        'sessions' => array(),
        'search_form' => '',
	      'active' => false,
        'title' => '',
        'hide_titles' => false,
	      'embed' => false,
        'links_new_tab' => true,
        'search_string' => false,
      ),
    ),
    'om_standalone_page' => array(
      'template' => 'om_standalone_page',
      'path' => $path .'/templates/components',
      'type' => 'theme',
      'variables' => array(
        'site_info' => array(),
        'live_categories' => '',
        'search' => '',
        'listing' => '',
        'live_class' => '',
      ),
    ),
    'om_categories_tabs_page' => array(
      'template' => 'om_categories_tabs_page',
      'path' => $path .'/templates/components',
      'type' => 'theme',
      'variables' => array(
        'site_info' => array(),
        'categories' => '',
      ),
    ),
    'om_session' => array(
      'template' => 'om_session',
      'path' => $path .'/templates/components',
      'type' => 'theme',
      'variables' => array(
        'agenda' => '',
        'player' => '',
	      'status' => array(),
        'title' => '',
        'description' => '',
	'links_new_tab' => true,
        'embed' => false,
        'share_method' => false,
      ),
    )
  );
}
