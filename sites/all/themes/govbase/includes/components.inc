<?php

function govbase_preprocess_om_search_results (&$vars) {
  $vars['messages'] = theme('status_messages');

  $vars['match_labels'] = array(
    'captions' => 'Captions',
    'cuepoints' => 'Agenda Items',
    'agenda_items' => 'Agenda',
    'sessions' => 'Session Text',
  );
  if (arg(0) == 'embed') {
    $vars['site_base'] = '/embed/full';
    $vars['link_base'] = '/embed/';
  }
  else {
    $vars['site_base'] = '/';
    $vars['link_base'] = '/';
  }

  if ($vars['search_string']) {
    $search = 'search='.$vars['search_string'];
  }
  if ($query = om_api_client_url_query_string()) {
    if (!$vars['search_string']) {
      $vars['site_base'] .= '?'.$query;
      $vars['query_add'] = '&'.$query;
      $vars['query_base'] = '?'.$query;
    }
    else {
      $vars['site_base'] .= '?'.$query.'&'.$search;
      $vars['query_add'] = '&'.$query.'&'.$search;
      $vars['query_base'] = '?'.$query.'&'.$search;
    }
  }
  else {
    if (!$vars['search_string']) {
      $vars['query_add'] = '';
      $vars['query_base'] = '';
    }
    else {
      $vars['query_add'] = '&'.$search;
      $vars['query_base'] = '?'.$search;
    }
  }
}

function govbase_preprocess_om_standalone_page (&$vars) {
  $vars['messages'] = theme('status_messages');

  if (arg(0) == 'embed') {
    $vars['embedded'] = true;
  }
  else {
    $vars['embedded'] = false;
  }
}



function govbase_preprocess_om_categories_tabs_page (&$vars) {
  $vars['messages'] = theme('status_messages');

  if (arg(0) == 'embed') {
    $vars['embedded'] = true;
  }
  else {
    $vars['embedded'] = false;
  }
}

function govbase_preprocess_om_session (&$vars) {
  $vars['messages'] = theme('status_messages');

  if (arg(0) == 'embed') {
    $vars['site_base'] = '/embed/full';
  }
  else {
    $vars['site_base'] = '/';
  }

  if ($query = om_api_client_url_query_string()) {
    $vars['site_base'] .= '?'.$query;
  }
}
