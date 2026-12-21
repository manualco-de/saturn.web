import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Table, type TableColumn } from "./Table";

type Person = { id: string; name: string; age: number };

const people: Person[] = [
  { id: "a", name: "Ada", age: 36 },
  { id: "b", name: "Alan", age: 41 },
];

const columns: TableColumn<Person>[] = [
  { key: "name", header: "Name", render: (row) => row.name },
  {
    key: "age",
    header: "Age",
    align: "end",
    render: (row) => <strong>{row.age}</strong>,
  },
];

function renderTable(rows: Person[]) {
  return render(
    <Table
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      emptyMessage="Nobody here"
      caption="People"
    />,
  );
}

describe("Table", () => {
  it("renders column headers and one row per item plus the header row", () => {
    renderTable(people);
    expect(screen.getByRole("table", { name: "People" })).toBeInTheDocument();
    expect(
      screen.getAllByRole("columnheader").map((h) => h.textContent),
    ).toEqual(["Name", "Age"]);
    expect(screen.getAllByRole("row")).toHaveLength(people.length + 1);
  });

  it("shows the empty message when there are no rows", () => {
    renderTable([]);
    expect(screen.getByText("Nobody here")).toBeInTheDocument();
    expect(screen.getAllByRole("row")).toHaveLength(2);
  });

  it("does not show the empty message when there are rows", () => {
    renderTable(people);
    expect(screen.queryByText("Nobody here")).not.toBeInTheDocument();
  });

  it("renders the content of an emphasis column", () => {
    render(
      <Table
        columns={[
          {
            key: "name",
            header: "Name",
            emphasis: true,
            render: (row: Person) => <a href={`/${row.id}`}>{row.name}</a>,
          },
        ]}
        rows={people}
        getRowKey={(row) => row.id}
        emptyMessage="Nobody here"
      />,
    );
    expect(screen.getByRole("link", { name: "Ada" })).toHaveAttribute(
      "href",
      "/a",
    );
  });

  it("puts render output in the right cell", () => {
    renderTable(people);
    const row = screen.getByRole("row", { name: /Alan/ });
    const cells = within(row).getAllByRole("cell");
    expect(cells[0]).toHaveTextContent("Alan");
    expect(cells[1]).toContainHTML("<strong>41</strong>");
  });
});
