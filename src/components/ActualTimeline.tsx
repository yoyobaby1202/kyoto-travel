import { Link } from "react-router-dom";
import { Film } from "lucide-react";
import { actualJourney } from "../data/actualJourney";
import { findPlace } from "../data/places";
import { MapLink } from "./Common";

export function ActualTimeline({ day }: { day: number }) {
  return <section className="actual-timeline" aria-label="實際旅程時間">
    <p className="md-day-note">實際旅程紀錄 · 日本時間 · 依旅行影片字卡</p>
    <div className="md-timeline">
      {actualJourney.filter(stop => stop.day === day).map(stop => {
        const place = findPlace(stop.place);
        const query = place?.query || (stop.name === "一澤信三郎帆布" ? "一澤信三郎帆布 京都" : stop.name === "野宮神社" ? "野宮神社 京都" : undefined);
        return <article className="md-item" key={stop.videoTime}>
          <div className="md-hour"><strong>{stop.time}</strong><small>12/{day + 9}</small></div>
          <span className="md-node filled" aria-hidden="true" />
          <div className="md-stop"><h3>{stop.name}</h3>
            <p>12.{day + 9} · {stop.time}</p>
            {stop.name.includes("HARUKA") && <p className="small">影片字卡時間；原訂車票14:00–15:20、8號車10C／10D。</p>}
            <div className="button-row">
              <Link className="text-link" to={`/recap?day=${day}&t=${stop.seconds}`} preventScrollReset><Film size={14}/> 影片 {stop.videoTime}</Link>
              {query && <MapLink query={query}>地點</MapLink>}
            </div>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
