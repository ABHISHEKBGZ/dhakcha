const prisma = require('../lib/prismaClient');

async function getBeneficiaryRecords(req, res) {
  try {
    const records = await prisma.beneficiaryRecord.findMany({
      where: { citizen_mobile: req.user.mobile }
    });

    return res.json(records);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getBeneficiaryRecords
};
