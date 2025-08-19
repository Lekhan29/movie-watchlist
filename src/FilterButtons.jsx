const FilterButtons = ({ setFilter }) => {
    return (
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')}>Show All</button>
        <button onClick={() => setFilter('above4')}>Above 4 ★</button>
        <button onClick={() => setFilter('below4')}>Below 4 ★</button>
      </div>
    );
  };
  
  export default FilterButtons;