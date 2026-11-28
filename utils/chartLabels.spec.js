import {
  chartLabels,
  hourNames,
  monthNames,
  weekdayNames,
} from "./chartLabels";

describe("chart labels", () => {
  it("names weekdays in the page's language, Sunday first", () => {
    expect(weekdayNames("en")[0]).toBe("Sunday");
    expect(weekdayNames("de")[1]).toBe("Montag");
    expect(weekdayNames("fr")[6]).toBe("samedi");
    expect(weekdayNames("es")).toHaveLength(7);
  });

  it("names months and hours too", () => {
    expect(monthNames("it")[0]).toBe("gennaio");
    expect(monthNames("pt")[11]).toBe("dezembro");
    expect(hourNames("en")[13]).toBe("1 PM");
    expect(hourNames("de")[13]).toBe("13 Uhr");
  });

  it("picks the right set for each chart", () => {
    expect(chartLabels("daily", "de")).toEqual(weekdayNames("de"));
    expect(chartLabels("weekly", "de")).toEqual(monthNames("de"));
    expect(chartLabels("hourly", "de")).toHaveLength(24);
  });
});
