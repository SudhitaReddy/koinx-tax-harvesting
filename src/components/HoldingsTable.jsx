import { useState } from "react";
import { formatCurrency } from "../utils/formatters";

const HoldingsTable = ({
  holdings = [],
  selected = [],
  setSelected,
}) => {
  const [showAll, setShowAll] =
    useState(false);

  const toggleRow = (item) => {
    const exists = selected.find(
      (coin) => coin.coin === item.coin
    );

    if (exists) {
      setSelected(
        selected.filter(
          (c) => c.coin !== item.coin
        )
      );
    } else {
      setSelected([...selected, item]);
    }
  };

  const allSelected =
    holdings.length > 0 &&
    selected.length === holdings.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(holdings);
    }
  };

  // Only 4 visible initially

  const visibleHoldings = showAll
    ? holdings
    : holdings.slice(0, 4);

  return (
    <div className="mt-8 bg-[#14192d] p-6 rounded-3xl">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-4xl font-bold">
          Holdings
        </h2>

        <button
          onClick={() =>
            setShowAll(!showAll)
          }
          className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl text-sm"
        >
          {showAll
            ? "Show Less"
            : "View All"}
        </button>
      </div>

      {/* Table */}

      <div className="overflow-auto rounded-2xl">
        <table className="w-full min-w-[1100px] text-sm">

          {/* Table Head */}

          <thead className="bg-[#14192d]">
            <tr className="border-b border-gray-700 text-left">

              <th className="pb-4 px-2">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  className="w-4 h-4"
                />
              </th>

              <th className="pb-4">
                Asset
              </th>

              <th className="pb-4">
                Holdings
              </th>

              <th className="pb-4">
                Current Price
              </th>

              <th className="pb-4">
                <div className="flex items-center gap-2">
                  Short-Term ▲
                </div>
              </th>

              <th className="pb-4">
                Long-Term
              </th>

              <th className="pb-4">
                Amount to Sell
              </th>
            </tr>
          </thead>

          {/* Table Body */}

          <tbody className="divide-y divide-gray-800">
            {visibleHoldings.length > 0 ? (
              visibleHoldings.map(
                (item, index) => {
                  const checked =
                    !!selected.find(
                      (coin) =>
                        coin.coin ===
                        item.coin
                    );

                  return (
                    <tr
                      key={`${item.coin}-${index}`}
                      className={`hover:bg-[#1a2440] transition-all duration-300 ${
                        checked
                          ? "bg-blue-900/40 border-l-4 border-blue-400"
                          : ""
                      }`}
                    >

                      {/* Checkbox */}

                      <td className="py-5 px-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleRow(item)
                          }
                          className="w-4 h-4"
                        />
                      </td>

                      {/* Asset */}

                      <td className="py-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.logo}
                            alt={item.coin}
                            className="w-10 h-10 rounded-full bg-white"
                          />

                          <div>
                            <div className="font-semibold text-base">
                              {item.coin}
                            </div>

                            <div className="text-gray-400 text-sm">
                              {item.coinName}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Holdings */}

                      <td>
                        <div>
                          <div className="font-medium">
                            {(
                              item.totalHolding ||
                              0
                            ).toFixed(4)}
                          </div>

                          <div className="text-gray-400 text-xs">
                            ₹
                            {(
                              item.averageBuyPrice ||
                              0
                            ).toFixed(2)}
                            /coin
                          </div>
                        </div>
                      </td>

                      {/* Current Price */}

                      <td className="font-medium">
                        ₹
                        {formatCurrency(
                          item.currentPrice ||
                            0
                        )}
                      </td>

                      {/* STCG */}

                      <td
                        className={`font-semibold ${
                          (item.stcg?.gain ||
                            0) >= 0
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        ₹
                        {formatCurrency(
                          item.stcg?.gain ||
                            0
                        )}

                        <div className="text-xs text-gray-400 mt-1">
                          {(
                            item.stcg
                              ?.balance || 0
                          ).toFixed(4)}{" "}
                          {item.coin}
                        </div>
                      </td>

                      {/* LTCG */}

                      <td
                        className={`font-semibold ${
                          (item.ltcg?.gain ||
                            0) >= 0
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        ₹
                        {formatCurrency(
                          item.ltcg?.gain ||
                            0
                        )}

                        <div className="text-xs text-gray-400 mt-1">
                          {(
                            item.ltcg
                              ?.balance || 0
                          ).toFixed(4)}{" "}
                          {item.coin}
                        </div>
                      </td>

                      {/* Amount */}

                      <td className="font-medium">
                        {checked
                          ? `${(
                              item.totalHolding ||
                              0
                            ).toFixed(4)} ${
                              item.coin
                            }`
                          : "-"}
                      </td>
                    </tr>
                  );
                }
              )
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-10 text-gray-400"
                >
                  No holdings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HoldingsTable;