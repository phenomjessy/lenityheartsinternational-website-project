import { describe, expect, test } from "bun:test";
import { departments } from "./departments-data";

describe("department composition supplied by LHO", () => {
  test("five departments", () => {
    expect(departments).toHaveLength(5);
  });

  const rosters = [
    ["Partnerships & Research Mobilisation", "Elizabeth Namugerwa", ["Patrick Bahati", "Steven Kiyemba"]],
    ["Administration & Finance", "Racheal Nabibisi", ["Edward Kibuuka", "Solomon Kiggundu"]],
    ["Programmes & Community Engagement", "Moses Muwanguzi", ["Brenda Nakakembo", "Moureen Kyamulabi"]],
    ["Communication & Visibility", "Patricia Nakanjako", ["Mercy Kugumisiriza", "Matthew Mujabi"]],
    ["Monitoring, Evaluation & Learning (MEL)", "Jessy Ssekyewa", ["Valerie Nalubega", "Alex Kawooya"]],
  ];

  for (const [name, lead, members] of rosters) {
    test(`${name} lead and team`, () => {
      const department = departments.find((entry) => entry.name === name);
      expect(department?.lead.name).toBe(lead);
      expect(department?.members.map((person) => person.name)).toEqual([...members]);
    });
  }
});