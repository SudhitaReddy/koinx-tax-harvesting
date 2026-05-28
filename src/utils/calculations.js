export const calculateAfterHarvesting = (
  initialGains,
  selectedHoldings
) => {
  const updated = JSON.parse(JSON.stringify(initialGains));

  selectedHoldings.forEach((item) => {
    if (item.stcg.gain > 0) {
      updated.stcg.profits += item.stcg.gain;
    } else {
      updated.stcg.losses += Math.abs(item.stcg.gain);
    }

    if (item.ltcg.gain > 0) {
      updated.ltcg.profits += item.ltcg.gain;
    } else {
      updated.ltcg.losses += Math.abs(item.ltcg.gain);
    }
  });

  return updated;
};

export const getRealisedCapitalGains = (data) => {
  const stcg =
    data.stcg.profits - data.stcg.losses;

  const ltcg =
    data.ltcg.profits - data.ltcg.losses;

  return stcg + ltcg;
};