import { useState, useEffect } from "react";
import countries from "../Data/countries.json";
import moment from "moment-timezone";
import getCountryFromTimezoneString from "../Functions/GetCountryFromTimezoneString";
import RegionsRadioSelect from "./RegionsRadioSelect";

function Form() {
  const [tzone, setTzone] = useState("");
  const [time, setTime] = useState("");
  const [region, setRegion] = useState("");

  function handleRegionChange(e) {
    setRegion(e.target.value);
    setTzone("");
    setTime("");
  }

  function handleTzoneChange(e) {
    setTzone(e.target.value);
  }

  useEffect(() => {
    if (!tzone) return;

    function updateTime() {
      const currentTime = moment()
        .tz(tzone)
        .format("HH:mm:ss");
      setTime(currentTime);
    }

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, [tzone]);

  const choosenCountry = tzone
    ? getCountryFromTimezoneString(countries, tzone)
    : "";

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-9 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">

              {/* REGION */}
              <h5 className="mb-3">Select a region</h5>
              <RegionsRadioSelect
                region={region}
                handleRegionChange={handleRegionChange}
              />

              <hr />

              {/* COUNTRY */}
              <h5 className="mb-2">Select a country</h5>
              <select
                className="form-select mb-3"
                value={tzone}
                onChange={handleTzoneChange}
                disabled={!region}
              >
                <option value="">-- Choose a country --</option>
                {region &&
                  countries[region]?.map(country => (
                    <option key={country[0]} value={country[1]}>
                      {country[0]}
                    </option>
                  ))}
              </select>

              {/* TIME DISPLAY */}
              {time ? (
                <div className="alert alert-primary text-center mt-4">
                  <div className="fs-2 fw-bold">{time}</div>
                  <div className="text-muted">{choosenCountry}</div>
                </div>
              ) : (
                <p className="text-muted text-center mt-4">
                  Choose a region and country to see the current time
                </p>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;
