<?php
/**
 * Preprocess and Helper Functions for core
 **/

/**
 * Implements hook_preprocess_hook
 */
function govbase_preprocess_html(&$variables) {
  $site_info = om_api_client_call('sites');
  if (empty($site_info)) {
    watchdog('ompg', 'No site information could be obtained');
    return;
  }

  // Suggest seperate header and footer script variables in addition to scripts if needed.
  $variables['header_scripts'] = drupal_get_js('header');
  $variables['footer_scripts'] = drupal_get_js('footer');

  if (!empty($_GET['iframe_mode'])) {
    $variables['classes_array'][] = 'iframe-mode';
    $variables['html_attributes'] = 'class="iframe-mode"';
  }

  $custom_css = theme_get_setting('govbase_custom_css', 'govbase');
  if ($custom_css) {
    $path = drupal_get_path('theme', 'govbase').'/css/custom/'.theme_get_setting('govbase_custom_css', 'govbase');
    $options = array('group' => 105);
    drupal_add_css($path, $options);
  }

  // Construct page title.
  $head_title = array(
    'title' => $site_info->om_user_settings_site_title,
    'name' => drupal_get_title(),
  );
  $variables['head_title_array'] = $head_title;
  $variables['head_title'] = implode(' | ', $head_title);
}

function govbase_preprocess_page (&$variables) {
  if (arg(0) == 'embed') {
    $variables['page']['site_base'] = '/embed/full';
  }
  else {
    $variables['page']['site_base'] = '/';
  }

  $site_info = om_api_client_call('sites');
  if (empty($site_info)) {
    return;
  }
  $variables['page']['site_info'] = $site_info;
}
