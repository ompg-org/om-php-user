import React from 'react';
import $ from 'jquery';
import Table from './Table.react';
import Row from './TableRow.react';
import Cell from './TableCell.react';
import LoadingSpinner from './LoadingSpinner.react';
import TabBar from './TabBar.react';
import CategorySelect from './CategorySelect.react';
import DisplayModeBar from './DisplayModeBar.react';
import LinkCell from './LinkCell.react';
import TimestampDateCell from './TimestampDateCell.react';
import DocumentCell from './DocumentCell.react';
import SessionPager from './SessionPager.react';
import { browserHistory } from 'react-router'

class ItemListing extends React.Component {
  constructor() {
    super();
    if (Drupal.settings.om_session_listing.embed) {
      var sessionBase = '/embed';
    }
    else {
      var sessionBase = '';
    }

    if (Drupal.settings.om_session_listing.dropdown) {
      var displayMode = 'year';
    }
    else {
      var displayMode = Drupal.settings.om_session_listing.display_mode;
    }

    this.state = {
      sessionSource: Drupal.settings.basePath+'api-cache/site/'+Drupal.settings.om_session_listing.user_id+'/sessions',
      categorySource: Drupal.settings.basePath+'api-cache/site/'+Drupal.settings.om_session_listing.user_id+'/categories',
      yearSource: Drupal.settings.basePath+'api-cache/site/'+Drupal.settings.om_session_listing.user_id+'/years',
      activeCategory: Drupal.settings.om_session_listing.category,
      activeTab: undefined,
      sessionBase: sessionBase,
      sessions: undefined, 
      categories: undefined,
      tabs: undefined,
      switcherOn: Drupal.settings.om_session_listing.switcherOn,
      displayMode: displayMode,
      dropDown: Drupal.settings.om_session_listing.dropdown,
      displayTabs: { 
        results: [
          {
            id: 'category',
            label: 'Category'
          },
          {
            id: 'year',
            label: 'Year'
          }
        ]
      },
      sessionsStatus: 'loading',
      tabStatus: 'loading',
      categoryStatus: 'loading'
    }
    this.updateList.bind(this);
    this.updateCategoriesAndTabs.bind(this);
    this.updateTabs.bind(this);
    this.tabLoad.bind(this);
    this.categoryLoad.bind(this);
  }

  componentDidMount() {
    //grab categories, and then sessions
    var start = 0;
    if (typeof this.props.params.id !== "undefined") {
      start = (this.props.params.id - 1)*10;
    }

    if (this.state.dropDown) {
      this.updateCategoriesAndTabs(start);
    }
    else {
      this.updateTabs(start);
    }
  }

  componentWillUpdate(nextProps, nextState) {
    if (this.props.params.id != nextProps.params.id) {
      var start = 0;
      if (typeof nextProps.params.id !== "undefined") {
        start = (nextProps.params.id - 1)*10;
      }

      this.updateList(this.state.activeTab, start);
      var scrol_pos = $("#session-list").scrollTop();
      $("#session-list").scrollTop(scrol_pos);
    }
  }

  render() {
    const {height, width, containerHeight, containerWidth, ...props} = this.props;
    if (this.state.switcherOn) {
      var switcherClass = "switcher-on";
    }
    else {
      var switcherClass = "switcher-off";
    }

    if (this.state.dropDown && typeof this.state.categories !== 'undefined' && this.state.categories.results.length > 1) {
      var dropDown = <CategorySelect categories={this.state.categories} activeTab={this.state.activeCategory} categoryLoad={this.categoryLoad.bind(this)} />
    }
    else {
      var dropDown = '';
    }

    if (this.state.sessionsStatus == 'loading' && this.state.tabStatus == 'loading') {
      return (
        <div className={"list-app "+switcherClass}>
          <LoadingSpinner />
        </div>
      );
    }
    else if (this.state.sessionsStatus == 'loading') {
      return (
        <div className={"list-app "+switcherClass}>
          {dropDown}
          <TabBar tabs={this.state.tabs} activeTab={this.state.activeTab} tabLoad={this.tabLoad.bind(this)} />
          <DisplayModeBar tabs={this.state.displayTabs} activeDisplayTab={this.state.activeDisplayTab} displayTabLoad={this.displayTabLoad.bind(this)} switcherOn={this.state.switcherOn} />
          <LoadingSpinner />
        </div>
      );
    }
    else if (this.state.sessions.results.length < 1) {
      return (
        <div className={"list-app "+switcherClass}>
          {dropDown}
          <TabBar tabs={this.state.tabs} activeTab={this.state.activeTab} tabLoad={this.tabLoad.bind(this)} />
          <DisplayModeBar tabs={this.state.displayTabs} activeDisplayTab={this.state.activeDisplayTab} displayTabLoad={this.displayTabLoad.bind(this)} switcherOn={this.state.switcherOn} />
          <div className="no-results">No sessions were found matching this category</div>
        </div>
      );
    }
    var rows = this.getTableCells(this.state.sessions.results);
    return (
      <div className={"list-app "+switcherClass}>
        {dropDown}
        <TabBar tabs={this.state.tabs} activeTab={this.state.activeTab} tabLoad={this.tabLoad.bind(this)} />
        <DisplayModeBar tabs={this.state.displayTabs} activeDisplayTab={this.state.activeDisplayTab} displayTabLoad={this.displayTabLoad.bind(this)} switcherOn={this.state.switcherOn} />
        <Table>
          <Row type="header">
            <Cell type="header">Session</Cell>
            <Cell type="header">{ "Date" }</Cell>
            <Cell type="header">Documents</Cell>
          </Row>
          { rows }
        </Table>
        <SessionPager totalSize={this.state.sessions.totalSize} currentPage={this.props.params.id} />
      </div>
    );
  }

  getTableCells(data) {
    var output = [];
    for (var x in data) {
      var rowChildren = [];
      //data[x].url = this.state.sessionBase+data[x].url;
      data[x].urlFinal = this.state.sessionBase + data[x].url;
      rowChildren.push(<LinkCell key={ x + '-link' } { ... data[x] } />);
      rowChildren.push(<TimestampDateCell key={ x + '-date' } { ... data[x] } />);
      rowChildren.push(<DocumentCell key={ x + '-docs' } { ... data[x] } />);
      output.push(<Row key={ x }>{ rowChildren }</Row>);
    }
    return output;
  }

  updateList(tab_id, start, resetpage) {
    var displayMode = this.state.displayMode;

    if (typeof tab_id !== "undefined") {
      // new dropdown setting shows a category selector above sessions tabbed by year
      if (this.state.dropDown) {
        var endpoint = this.state.sessionSource+"?year[]="+tab_id+"&category[]="+this.state.activeCategory+"&start="+start+"&limit=10";
      }
      // no dropdown, single category specified shows listing of only 1 category
      else if (displayMode == 'category') {
        var endpoint = this.state.sessionSource+"?category[]="+tab_id+"&start="+start+"&limit=10";
      }
      // shows all sessions organized by year tabs
      else if (displayMode == 'year') {
        if(Drupal.settings.om_session_listing.category) {
          var endpoint = this.state.sessionSource+"?year[]="+tab_id+"&category[]="+Drupal.settings.om_session_listing.category+"&start="+start+"&limit=10";
        }
        else {
          var endpoint = this.state.sessionSource+"?year[]="+tab_id+"&start="+start+"&limit=10";
        }
      }
    }
    else if (this.state.dropDown && typeof this.state.activeTab !== 'undefined') {
      var endpoint = this.state.sessionSource+"?year[]="+this.state.activeTab+"&category[]="+this.state.activeCategory+"&start="+start+"&limit=10";
    }
    else {
      var endpoint = this.state.sessionSource+"?start="+start+"&limit=10";
    }
    this.serverRequest = $.get(endpoint, function (result) {
      this.setState({
        sessions: result,
        sessionsStatus: 'ready'
      });
      if (typeof resetpage !== "undefined" && resetpage == 1) {
        browserHistory.push('/');
      }
    }.bind(this));
  }

  updateCategoriesAndTabs(start) {
    var categorySource = this.state.categorySource;

    this.serverRequest = $.get(categorySource, function (result) {
      var categories = []
      for (var i=0; i < result.results.length; i++) {
        if (result.results[i].hidden == "0") {
          categories.push(result.results[i])
        }
      }

      result.results = categories 

      if (this.state.activeCategory) {
        var activeCategory = this.state.activeCategory;
      }
      else {
        var activeCategory = result.results[0].id; 
      }
      this.setState({
        categories: result,
        categoryStatus: 'ready',
        activeCategory: activeCategory,
      }, function() { this.updateTabs(start)} );
    }.bind(this));
  }
  
  updateTabs(start, displayMode) {
    var defaultTab = Drupal.settings.om_session_listing.default_tab;
    var tabSource = this.state.categorySource;

    if (typeof displayMode === "undefined") {
      var displayMode = this.state.displayMode;
    }

    if (displayMode == 'year') {
      var tabSource = this.state.yearSource;
    }

    this.serverRequest = $.get(tabSource, function (result) {
      var newTabs = []
      // in category tab display mode, if a specific category is defined hide the others
      if (Drupal.settings.om_session_listing.category && displayMode == 'category') {
        for (var i=0; i < result.results.length; i++) {
          if (result.results[i].id == Drupal.settings.om_session_listing.category) {
            newTabs.push(result.results[i])
          }
        }
      }
      else if (displayMode != 'year') {
        for (var i=0; i < result.results.length; i++) {
          if (result.results[i].hidden == "0") {
            newTabs.push(result.results[i])
          }
        }
      }
      else {
        newTabs = result.results
      }
      result.results = newTabs

      this.setState({
        tabs:result,
        tabStatus: 'ready',
        activeTab: result.results[defaultTab].id,
        activeDisplayTab: displayMode
      }, function() { this.updateList(result.results[defaultTab].id, start) });
    }.bind(this));
  }

  tabLoad(tab_id) {
    this.setState({
      sessionsStatus: 'loading',
      activeTab: tab_id
    });
    this.updateList(tab_id, 0, 1);
  }

  categoryLoad(category_id) {
    var start = 0;
    this.setState({
      sessionsStatus: 'loading',
      activeCategory: category_id,
      activeTab: undefined
    }, function() { this.updateTabs(start) });
  }

  displayTabLoad(tab_id) {
    this.setState({
      sessionsStatus: 'loading',
      activeDisplayTab: tab_id,
      displayMode: tab_id,
    });
    this.updateTabs(0, tab_id);
  }
}

export default ItemListing;
