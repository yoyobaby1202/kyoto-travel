import { test } from "node:test";
import assert from "node:assert/strict";
import { actualJourney } from "../data/actualJourney";
import { recapVideoUrl } from "../data/recap";
import { youtubeVideoId } from "./youtube";
test("實際影片紀錄具有正確日期、順序及可定位的影片秒數", () => {
  assert.equal(actualJourney.length, 19);
  assert.equal(youtubeVideoId(recapVideoUrl), "AHQU3Pn2cyw");
  for (const [index, stop] of actualJourney.entries()) {
    assert.equal(stop.date, `2026-12-${stop.day + 9}`);
    assert.match(stop.time, /^\d{2}:\d{2}$/);
    const [minutes, seconds] = stop.videoTime.split(":").map(Number);
    assert.equal(stop.seconds, minutes * 60 + seconds);
    if (index) assert.ok(stop.seconds > actualJourney[index - 1].seconds);
  }
  assert.deepEqual(actualJourney.filter(s => s.day === 3).map(s => s.time), ["09:40", "13:10", "15:20", "17:40"]);
  assert.equal(actualJourney.at(-1)?.time, "13:30");
});
