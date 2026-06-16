import "./styles.css";

export function DailyForecastCard({ forecast }) {
  console.log("Forecasts:", forecast);
  return (
    <section className="daily-forecast">
      {forecast.map((day) => (
        <div className="forecast-card" key={day.full_date || day.date}>
          <div>
            <p className="card-weekday">{day.weekday}</p>
            <p className="card-date">({day.date})</p>
          </div>

          <img
            src={`./icons-weather/${day.condition}.svg`}
            alt={day.description}
          />

          <div>
            <span>
              {day.min}/{day.max}°
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
