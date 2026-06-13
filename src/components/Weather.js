const Weather = ({ data }) => {
  return (
    <div className="info">
      {data.temperature && (
        <p className="info_key">
          Tempeture : <span className="info_value">{data.temperature}</span>
        </p>
      )}
      {data.city && (
        <p className="info_key">
          City : <span className="info_value">{data.city}</span>
        </p>
      )}
      {data.county && (
        <p className="info_key">
          Country : <span className="info_value">{data.country}</span>
        </p>
      )}
      {data.humidity && (
        <p className="info_key">
          Humidity : <span className="info_value">{data.humidity}</span>
        </p>
      )}
      {data.description && (
        <p className="info_key">
          Description : <span className="info_value">{data.description}</span>
        </p>
      )}
      {data.error && (
        <p className="info_key">
          <span className="info_value">{data.error}</span>
        </p>
      )}
    </div>
  );
};

export default Weather;
//   temperature: "",
//    city: "",
//    country: "",
//   humidity: "",
//   description: "",
//   error: "Please Enter Data...",
