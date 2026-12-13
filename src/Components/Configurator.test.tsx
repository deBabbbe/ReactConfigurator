import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { ConfigEntry, FileConfigEntry } from "../DataTypes/ConfigEntries";
import Configurator from "./Configurator";

const sampleConfigs: FileConfigEntry[] = [
  {
    fileName: "web.config",
    configs: [
      { config: "Common.Imap.Username", type: "string", key: "1", value: "Schorsch" },
      { config: "Common.Imap.Url", type: "string", key: "2", value: "[PLEASE FILL VALUE]" },
      { config: "Other.Setting", type: "string", key: "3", value: "ok" },
    ],
  },
  {
    fileName: "EmailImporter.exe.config",
    configs: [{ config: "EmailImporter.Imap.Username", type: "string", key: "4", value: "" }],
  },
];

function Harness({ initial = sampleConfigs }: { initial?: FileConfigEntry[] }) {
  const [loadedConfigs, setLoadedConfigs] = useState(initial);
  return <Configurator loadedConfigs={loadedConfigs} setLoadedConfigs={setLoadedConfigs} onReload={() => undefined} />;
}

describe("Configurator", () => {
  it("filters entries by search text", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const search = screen.getByLabelText("Filter configs");
    await user.type(search, "Username");

    expect(screen.getByDisplayValue("Common.Imap.Username")).toBeInTheDocument();
    expect(screen.queryByDisplayValue("Common.Imap.Url")).not.toBeInTheDocument();
  });

  it("adds a new entry from the filter text", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const search = screen.getByLabelText("Filter configs");
    await user.type(search, "Brand.New.Key");
    await user.click(screen.getByTitle("Hinzufügen"));

    expect(screen.getByDisplayValue("Brand.New.Key")).toBeInTheDocument();
    expect(search).toHaveValue("");
  });

  it("removes an entry", () => {
    render(<Harness />);

    const rowInput = screen.getByDisplayValue("Other.Setting");
    const row = rowInput.closest("tr");
    expect(row).not.toBeNull();
    fireEvent.click(within(row as HTMLTableRowElement).getByTitle("Löschen"));

    expect(screen.queryByDisplayValue("Other.Setting")).not.toBeInTheDocument();
  });

  it("updates an entry value immutably in loaded configs", async () => {
    const user = userEvent.setup();
    let latest: FileConfigEntry[] = sampleConfigs;

    function TrackingHarness() {
      const [loadedConfigs, setLoadedConfigs] = useState(sampleConfigs);
      const handleSetLoadedConfigs = (next: FileConfigEntry[]) => {
        latest = next;
        setLoadedConfigs(next);
      };
      return (
        <Configurator
          loadedConfigs={loadedConfigs}
          setLoadedConfigs={handleSetLoadedConfigs}
          onReload={() => undefined}
        />
      );
    }

    render(<TrackingHarness />);

    const valueInput = screen.getByDisplayValue("Schorsch");
    await user.clear(valueInput);
    await user.type(valueInput, "Updated");

    const updated = latest[0].configs.find((entry: ConfigEntry) => entry.config === "Common.Imap.Username");
    expect(updated?.value).toBe("Updated");
  });
});
