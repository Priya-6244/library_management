const transitions = {
  available: ["borrowed"],
  borrowed: ["available"]
};
module.exports.canTransition = (from, to) => transitions[from]?.includes(to);