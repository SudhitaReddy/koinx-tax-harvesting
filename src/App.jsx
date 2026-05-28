import { useEffect, useState } from "react";

import HarvestCard from "./components/HarvestCard";
import HoldingsTable from "./components/HoldingsTable";

import { capitalGains } from "./data/capitalGains";
import { holdings } from "./data/holdings";

import {
  calculateAfterHarvesting,
  getRealisedCapitalGains,
} from "./utils/calculations";

function App() {
  const [selected, setSelected] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showNotes, setShowNotes] =
    useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const afterHarvesting =
    calculateAfterHarvesting(
      capitalGains,
      selected
    );

  const preGain =
    getRealisedCapitalGains(
      capitalGains
    );

  const postGain =
    getRealisedCapitalGains(
      afterHarvesting
    );

  const savings = preGain - postGain;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#081028] text-white text-3xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#081028] text-white p-6">

      {/* Disclaimer */}

      <div className="bg-[#162a63] border border-blue-500/20 rounded-2xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              i
            </div>

            <div>
              <div className="font-semibold">
                Important Notes And Disclaimers
              </div>

              <div className="text-sm text-gray-300">
                Tax harvesting calculations are estimates only.
              </div>
            </div>
          </div>

          <button
            onClick={() =>
              setShowNotes(!showNotes)
            }
            className="text-2xl"
          >
            {showNotes ? "−" : "+"}
          </button>
        </div>

        {showNotes && (
          <div className="mt-4 text-sm text-gray-300 leading-7">
            <ul className="list-disc ml-6 space-y-2">
              <li>
                Tax harvesting depends on
                market conditions.
              </li>

              <li>
                Calculations are based on
                selected holdings.
              </li>

              <li>
                Actual tax liability may vary.
              </li>

              <li>
                Please consult your tax
                advisor before making
                financial decisions.
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 gap-6">
        <HarvestCard
          title="Pre Harvesting"
          data={capitalGains}
        />

        <HarvestCard
          title="After Harvesting"
          data={afterHarvesting}
          blue={true}
          savings={savings}
        />
      </div>

      {/* Holdings Table */}

      <HoldingsTable
        holdings={holdings}
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}

export default App;