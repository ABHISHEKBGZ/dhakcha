const prisma = require('../lib/prismaClient');
const { logAuditAction } = require('../middleware/auditLogger');
const { v4: uuidv4 } = require('uuid');

async function submitComplaint(req, res) {
  try {
    const { citizen_name, citizen_mobile, scheme_id, category, title, description, ward, user_id } = req.body;
    if (!citizen_mobile || !category || !title || !description) {
      return res.status(400).json({ error: 'सभी जरूरी फ़ील्ड (मोबाइल, श्रेणी, विषय और विवरण) भरें' });
    }

    const ticketId = `CMP-${Date.now().toString().slice(-8)}`;

    const complaint = await prisma.complaint.create({
      data: {
        ticket_id: ticketId,
        user_id: user_id || null,
        citizen_name: citizen_name || 'नागरिक',
        citizen_mobile,
        scheme_id: scheme_id || null,
        category,
        title,
        description,
        ward: ward || null,
        status: 'submitted',
        escalation_level: 1
      }
    });

    // Create timeline entry
    await prisma.complaintTimeline.create({
      data: {
        complaint_id: complaint.id,
        action: 'submitted',
        actor: 'citizen',
        note: 'शिकायत दर्ज की गई'
      }
    });

    return res.json({
      success: true,
      ticket_id: ticketId,
      message: `शिकायत दर्ज हुई। टिकट नंबर: ${ticketId}`
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function trackComplaint(req, res) {
  try {
    const complaint = await prisma.complaint.findUnique({
      where: { ticket_id: req.params.ticket_id }
    });

    if (!complaint) {
      return res.status(404).json({ error: 'टिकट नंबर नहीं मिला' });
    }

    const timeline = await prisma.complaintTimeline.findMany({
      where: { complaint_id: complaint.id },
      orderBy: { created_at: 'asc' }
    });

    const scheme = complaint.scheme_id ? await prisma.scheme.findUnique({
      where: { id: complaint.scheme_id }
    }) : null;

    const statusMap = {
      submitted: 'जमा हुआ',
      under_review: 'समीक्षाधीन',
      assigned: 'सौंपा गया',
      in_progress: 'प्रगति में',
      resolved: 'हल हुआ',
      closed: 'बंद',
      escalated: 'एस्केलेट'
    };

    return res.json({
      ...complaint,
      scheme_name: scheme ? scheme.name : null,
      status_hindi: statusMap[complaint.status] || complaint.status,
      timeline
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getComplaintsByMobile(req, res) {
  try {
    const complaints = await prisma.complaint.findMany({
      where: { citizen_mobile: req.params.mobile },
      orderBy: { created_at: 'desc' }
    });

    const statusMap = {
      submitted: 'जमा हुआ',
      under_review: 'समीक्षाधीन',
      assigned: 'सौंपा गया',
      in_progress: 'प्रगति में',
      resolved: 'हल हुआ',
      closed: 'बंद',
      escalated: 'एस्केलेट'
    };

    const formattedComplaints = complaints.map(c => ({
      ...c,
      status_hindi: statusMap[c.status] || c.status
    }));

    return res.json(formattedComplaints);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getAllComplaints(req, res) {
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: { created_at: 'desc' }
    });

    const statusMap = {
      submitted: 'जमा हुआ',
      under_review: 'समीक्षाधीन',
      assigned: 'सौंपा गया',
      in_progress: 'प्रगति में',
      resolved: 'हल हुआ',
      closed: 'बंद',
      escalated: 'एस्केलेट'
    };

    const formattedComplaints = complaints.map(c => ({
      ...c,
      status_hindi: statusMap[c.status] || c.status
    }));

    return res.json(formattedComplaints);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function updateComplaintStatus(req, res) {
  try {
    const { status, assigned_to, resolution_notes, escalation_level } = req.body;

    const data = {
      status,
      assigned_to: assigned_to || null,
      resolution_notes: resolution_notes || null,
      escalation_level: escalation_level ? parseInt(escalation_level, 10) : 1
    };

    if (status === 'resolved') {
      data.resolved_at = new Date();
    }

    const updatedComplaint = await prisma.complaint.update({
      where: { id: req.params.id },
      data
    });

    const statusMap = {
      submitted: 'जमा हुआ',
      under_review: 'समीक्षाधीन',
      assigned: 'सौंपा गया',
      in_progress: 'प्रगति में',
      resolved: 'हल हुआ',
      closed: 'बंद',
      escalated: 'एस्केलेट'
    };

    // Add to timeline
    await prisma.complaintTimeline.create({
      data: {
        complaint_id: req.params.id,
        action: status,
        actor: req.user.name || 'Admin',
        note: resolution_notes || `स्थिति: ${statusMap[status] || status}`
      }
    });

    await logAuditAction(req.user.id, `COMPLAINT_${status.toUpperCase()}`, 'complaint', req.params.id, resolution_notes || '', req.ip);

    return res.json({ success: true, complaint: updatedComplaint });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  submitComplaint,
  trackComplaint,
  getComplaintsByMobile,
  getAllComplaints,
  updateComplaintStatus
};
