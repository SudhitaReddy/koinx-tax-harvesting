const HarvestCard = ({
  title,
  data,
  blue,
  savings = 0,
}) => {
  const stcgNet =
    data.stcg.profits - data.stcg.losses;

  const ltcgNet =
    data.ltcg.profits - data.ltcg.losses;

  const realised = stcgNet + ltcgNet;

  return (
    <div
      className={`rounded-3xl p-6 transition hover:scale-[1.01]${
        blue
          ? "bg-blue-600"
          : "bg-[#14192d]"
      }`}
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        <button className="bg-white/10 px-4 py-2 rounded-xl text-sm">
          FY 2024-25
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm mb-5">
        <div></div>

        <div className="text-gray-300">
          Short-term
        </div>

        <div className="text-gray-300">
          Long-term
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-gray-300">
            Profits
          </div>

          <div>
            ₹
            {data.stcg.profits.toFixed(2)}
          </div>

          <div>
            ₹
            {data.ltcg.profits.toFixed(2)}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-gray-300">
            Losses
          </div>

          <div>
            ₹
            {data.stcg.losses.toFixed(2)}
          </div>

          <div>
            ₹
            {data.ltcg.losses.toFixed(2)}
          </div>
        </div>

        <div className="border-t border-white/20 pt-4 grid grid-cols-3 gap-4">
          <div className="font-semibold">
            Net Capital Gains
          </div>

          <div
            className={
              stcgNet >= 0
                ? "text-green-300"
                : "text-red-300"
            }
          >
            ₹{stcgNet.toFixed(2)}
          </div>

          <div
            className={
              ltcgNet >= 0
                ? "text-green-300"
                : "text-red-300"
            }
          >
            ₹{ltcgNet.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="text-gray-300 mb-2">
          Realised Capital Gains
        </div>

        <div className="text-5xl font-bold">
          ₹{realised.toFixed(2)}
        </div>

        {savings > 0 && (
          <div className="mt-4 bg-green-500/20 border border-green-400 text-green-200 px-4 py-3 rounded-xl">
            🎉 You're going to save ₹
            {savings.toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
};

export default HarvestCard;