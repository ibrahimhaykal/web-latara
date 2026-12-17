/** Batas panjang isian, dipakai form di browser dan pemeriksaan di server. */
export const bugReportLimits = {
  description: 3000,
  steps: 2000,
  device: 200,
  replyEmail: 200,
};

/** Isian tersembunyi. Manusia tidak melihatnya, bot biasanya mengisinya. */
export const botTrapField = "website";
