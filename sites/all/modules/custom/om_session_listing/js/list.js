import React from 'react';
import ReactDOM from 'react-dom';
import { Table, Column, Cell } from 'fixed-data-table-2';
import ItemListing from './components/ItemListing.react';
import { Router, Route, IndexRoute, Link, browserHistory } from 'react-router'

window.addEventListener('load', weReady);

function weReady() {
  ReactDOM.render(
    <Router history={browserHistory}>
      <Route path="/" component={ItemListing}>
        <Route path="/pages/:id" component={ItemListing} />
        <Route path="embed/full" component={ItemListing} />
        <Route path="embed/full/pages/:id" component={ItemListing} />
        <Route path="embed/listing" component={ItemListing} />
        <Route path="embed/listing/pages/:id" component={ItemListing} />
      </Route>
    </Router>,
    document.getElementById('session-list')
  );
}
