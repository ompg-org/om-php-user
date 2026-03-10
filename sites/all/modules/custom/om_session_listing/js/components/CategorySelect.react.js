import React from 'react';
import Select from 'react-select';

class CategorySelect extends React.Component {
  constructor(props) {
    super(props);
    this.handleSelectChange = this.handleSelectChange.bind(this);
  }

  render() {
    if (this.props.categories.results.length > 0) {
      var options = [];
      var defaultValue = false;
      for (var i=0; i < this.props.categories.results.length; i++) {
        options.push({'value': this.props.categories.results[i].id, 'label': this.props.categories.results[i].label});
        if (this.props.categories.results[i].id == this.props.activeTab) {
          defaultValue = {'value': this.props.categories.results[i].id, 'label': this.props.categories.results[i].label} 
        }
      }

      return (
          <div id="category-select">
            <h3>Meeting Type:</h3>
            <Select
              value={defaultValue}
              options={options}
              onChange={this.handleSelectChange}
              />
            </div>
        );
    }
    else {
      return (null);
    }
  }

  handleSelectChange(selectedOption) {
    this.props.categoryLoad(selectedOption.value); 
  }
}

module.exports = CategorySelect;
