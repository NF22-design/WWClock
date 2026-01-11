import regions from "../Data/regions.json";

function RegionsRadioSelect({ region, handleRegionChange }) {
  return (
    <div className="row">
      {regions.map(([value, label]) => (
        <div key={value} className="col-6 col-md-3 mb-2">
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="region"
              id={value}
              value={value}
              checked={region === value}
              onChange={handleRegionChange}
            />
            <label className="form-check-label" htmlFor={value}>
              {label}
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RegionsRadioSelect;
