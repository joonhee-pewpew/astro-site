import ical from 'ical.js';

const ICAL_URL = 'https://calendar.worksmobile.com/external/ical/public/300114474/300114474/calendar.ics?publishedKey=5c9b2a5ae43b2f4cb93833c15d9815fab9a48eeba23b105330088cc78578cf9167277067f92b3655d32f15333bac3f7030b4ec86eb15dc38&rd=300114474&rl=24101';

async function fetchICalData() {
  const res = await fetch(ICAL_URL);
  const text = await res.text();
  const jcalData = ical.parse(text);
  const comp = new ical.Component(jcalData);
  const events = comp.getAllSubcomponents('vevent').map(event => {
    const e = new ical.Event(event);
    return {
      summary: e.summary,
      start: e.startDate.toJSDate(),
      end: e.endDate.toJSDate()
    };
  });
  return events;
}

export default fetchICalData;