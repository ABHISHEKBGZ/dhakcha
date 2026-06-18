const prisma = require('../lib/prismaClient');

async function logAuditAction(userId, action, resourceType, resourceId, details, ip) {
  try {
    await prisma.auditLog.create({
      data: {
        user_id: userId,
        action,
        resource_type: resourceType,
        resource_id: resourceId,
        details,
        ip_address: ip
      }
    });
  } catch (err) {
    console.error('Failed to log audit action:', err);
  }
}

module.exports = {
  logAuditAction
};
