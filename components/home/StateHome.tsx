import { FirstPrize, PrizeTiers } from "@/components/DrawResult";
import NextBumper from "@/components/NextBumper";
import ResultList from "@/components/ResultList";
import ScheduleTable from "@/components/ScheduleTable";
import { getDrawTitle } from "@/lib/draws";
import type { HomeData } from "@/lib/home";
import { site } from "@/lib/site";
import { formatDate, formatWeekday } from "@/lib/time";
import { AboutBlock, HomeFaq, NoResults, TodayStatus, PreviousResult } from "./blocks";

/** State site: the result laid out as a ruled sheet, facts first, every tier in one table. */
const StateHome = ({ data }: { data: HomeData }) => (
  <div className="stack">
    <header className="page-head">
      <h1>{site.home.heading}</h1>
      <p className="lead">{site.home.lead}</p>
    </header>
    <TodayStatus data={data} />
    <NextBumper bumper={data.nextBumper} />
    {data.featured ? (
      <section aria-labelledby="sheet-heading">
        <h2 id="sheet-heading">
          {getDrawTitle(data.featured)} {data.featured.draw_code}
        </h2>
        <dl className="facts">
          <div>
            <dt>Draw date</dt>
            <dd>
              {formatDate(data.featured.draw_date)} ({formatWeekday(data.featured.draw_date)})
            </dd>
          </div>
          <div>
            <dt>Draw number</dt>
            <dd>{data.featured.draw_code}</dd>
          </div>
          <div>
            <dt>Venue</dt>
            <dd>Gorky Bhavan, Thiruvananthapuram</dd>
          </div>
        </dl>
        <FirstPrize draw={data.featured} />
        <PrizeTiers draw={data.featured} layout="table" />
      </section>
    ) : (
      <NoResults data={data} />
    )}
    <section aria-labelledby="recent-heading">
      <h2 id="recent-heading">Previous results</h2>
      <ResultList draws={data.recent.slice(0, 12)} />
    </section>
    <section aria-labelledby="schedule-heading">
      <h2 id="schedule-heading">Weekly draw schedule</h2>
      <ScheduleTable today={formatWeekday(data.today)} />
    </section>
    <PreviousResult data={data} />
    <AboutBlock />
    <HomeFaq />
  </div>
);

export default StateHome;
