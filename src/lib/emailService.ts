export interface EmailPayload {
  type: 'lifeos_access' | 'project_intake' | 'waitlist' | 'contact' | 'feedback';
  email: string;
  name?: string;
  company?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  details?: string;
  product?: string;
  department?: 'general' | 'lifeos' | 'buisos' | 'heartos';
  currency?: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
  autoSent: boolean;
  dispatchId?: string;
  gmailUrl: string;
  outlookUrl: string;
  mailtoUrl: string;
  formattedBody: string;
  recipient: string;
  subject: string;
  deliveryMethod?: string;
  error?: string;
}

/**
 * Generate formatted subject & body for inquiries & feedback
 */
export function formatEmailContent(payload: EmailPayload) {
  let recipient = 'wangchuk@25kstudio.online';
  let subject = '';
  let body = '';

  const lowerProduct = (payload.product || '').toLowerCase();
  const dept = payload.department;

  if (payload.type === 'feedback') {
    if (lowerProduct.includes('lifeos') || lowerProduct.includes('life') || dept === 'lifeos') {
      recipient = 'lifeos@25kstudio.online';
      subject = `[LifeOS User Feedback] - ${payload.email || 'Anonymous'}`;
    } else if (lowerProduct.includes('businessos') || lowerProduct.includes('buisos') || dept === 'buisos') {
      recipient = 'buisos@25kstudio.online';
      subject = `[BusinessOS Feedback & Feature Request] - ${payload.email || 'Anonymous'}`;
    } else if (lowerProduct.includes('heartos') || lowerProduct.includes('heart') || dept === 'heartos') {
      recipient = 'heartos@25kstudio.online';
      subject = `[HeartOS Feedback & Thoughts] - ${payload.email || 'Anonymous'}`;
    } else {
      recipient = 'wangchuk@25kstudio.online';
      subject = `[Product Feedback] 25KSTUDIOS - ${payload.email || 'Anonymous'}`;
    }

    body =
      `Hello 25KSTUDIOS Team,\n\n` +
      `New feedback has been submitted for ${payload.product || '25K Operating Systems'}.\n\n` +
      `User Email: ${payload.email || 'Not provided'}\n` +
      `Product / Channel: ${payload.product || 'General'}\n` +
      `Timestamp: ${new Date().toLocaleString()}\n\n` +
      `--- FEEDBACK / THOUGHTS ---\n` +
      `${payload.details || 'No text provided'}\n\n` +
      `Note: All feedback is accepted and worked on immediately to improve the product according to user needs and demands.`;
  } else if (payload.type === 'lifeos_access') {
    recipient = 'lifeos@25kstudio.online';
    subject = `LifeOS App Access & Inquiries - ${payload.email}`;
    body =
      `Hello 25KSTUDIOS Team,\n\n` +
      `I would like to receive LifeOS access details and activation instructions.\n\n` +
      `User Email: ${payload.email}\n` +
      `Request Type: LifeOS Portal Link (lifeos.25kstudio.online)\n` +
      `Timestamp: ${new Date().toLocaleString()}\n\n` +
      `Please send details to my email.\n\n` +
      `Thank you!`;
  } else if (payload.type === 'project_intake') {
    recipient = 'wangchuk@25kstudio.online';
    const clientName = payload.company || payload.name || 'New Client';
    const disciplines = payload.services?.join(', ') || 'General Systems & Design';
    subject = `Project Brief: ${clientName} [${disciplines}]`;
    body =
      `Dear Wangchuk & 25KSTUDIOS Team,\n\n` +
      `I would like to start a project with 25KSTUDIOS.\n\n` +
      `--- CLIENT DETAILS ---\n` +
      `Name: ${payload.name || 'N/A'}\n` +
      `Work Email: ${payload.email}\n` +
      `Company/Entity: ${payload.company || 'N/A'}\n\n` +
      `--- PROJECT PARAMETERS ---\n` +
      `Selected Disciplines: ${disciplines}\n` +
      `Currency: ${payload.currency || 'USD'}\n` +
      `Budget Allocation: ${payload.budget || 'To be discussed'}\n` +
      `Target Timeline: ${payload.timeline || 'Flexible'}\n\n` +
      `--- PROJECT DETAILS & OBJECTIVES ---\n` +
      `${payload.details || 'To be discussed during discovery.'}\n\n` +
      `Sent via 25KSTUDIOS Project Intake Portal (${new Date().toLocaleString()})`;
  } else if (payload.type === 'waitlist') {
    if (lowerProduct.includes('heart') || dept === 'heartos') {
      recipient = 'heartos@25kstudio.online';
    } else if (lowerProduct.includes('business') || lowerProduct.includes('buis') || dept === 'buisos') {
      recipient = 'buisos@25kstudio.online';
    } else if (lowerProduct.includes('life') || dept === 'lifeos') {
      recipient = 'lifeos@25kstudio.online';
    } else {
      recipient = 'wangchuk@25kstudio.online';
    }

    subject = `Early Access / OS Launch: ${payload.product || 'Product'} - ${payload.name || payload.email}`;
    body =
      `Hello Wangchuk & 25KSTUDIOS Team,\n\n` +
      `I would like to access ${payload.product || '25KSTUDIOS OS'}.\n\n` +
      `Name: ${payload.name || 'N/A'}\n` +
      `Email: ${payload.email}\n` +
      `Primary Goal / Use Case: ${payload.details || 'N/A'}\n\n` +
      `Sent via 25KSTUDIOS OS Portal (${new Date().toLocaleString()})`;
  } else {
    // Contact type
    if (dept === 'lifeos') {
      recipient = 'lifeos@25kstudio.online';
      subject = `[LifeOS Message] from ${payload.name || payload.email}`;
    } else if (dept === 'buisos') {
      recipient = 'buisos@25kstudio.online';
      subject = `[BusinessOS Message] from ${payload.name || payload.email}`;
    } else if (dept === 'heartos') {
      recipient = 'heartos@25kstudio.online';
      subject = `[HeartOS Message] from ${payload.name || payload.email}`;
    } else {
      recipient = 'wangchuk@25kstudio.online';
      subject = `[Message / Inquiry] from ${payload.name || payload.email}`;
    }

    body =
      `Hello 25KSTUDIOS Team,\n\n` +
      `Name: ${payload.name || 'N/A'}\n` +
      `Email: ${payload.email}\n` +
      `Channel: ${dept || 'General / Web / Marketing'}\n` +
      `Message: ${payload.details || ''}\n\n` +
      `Sent from 25KSTUDIOS Contact Desk (${new Date().toLocaleString()})`;
  }

  const encodedRecipient = encodeURIComponent(recipient);
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedRecipient}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedRecipient}&subject=${encodedSubject}&body=${encodedBody}`;
  const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

  return {
    recipient,
    subject,
    body,
    gmailUrl,
    outlookUrl,
    mailtoUrl,
  };
}

/**
 * Fast fetch with timeout protection helper
 */
async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs = 5000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

/**
 * Dispatch inquiry to server API or Cloudflare Pages Function with automatic fast verification
 */
export async function sendEmailInquiry(payload: EmailPayload): Promise<EmailResponse> {
  const content = formatEmailContent(payload);
  const dispatchId = `25K-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 1000)}`;

  // Asynchronously store backup in localStorage (non-blocking)
  try {
    const key = `25k_inquiries_${payload.type}`;
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    stored.push({
      ...payload,
      dispatchId,
      recipient: content.recipient,
      subject: content.subject,
      timestamp: new Date().toISOString(),
    });
    if (stored.length > 50) stored.shift();
    localStorage.setItem(key, JSON.stringify(stored));
  } catch {}

  // Step 1: Attempt local API route / Cloudflare Pages Function (/api/send-email) with a 5-second timeout
  try {
    const response = await fetchWithTimeout(
      '/api/send-email',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          dispatchId,
          subject: content.subject,
          formattedBody: content.body,
          recipient: content.recipient,
        }),
      },
      5000
    );

    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      return {
        success: true,
        autoSent: true,
        deliveryMethod: data.deliveryMethod || 'server_api',
        message: 'MESSAGE SENT',
        dispatchId: data.dispatchId || dispatchId,
        gmailUrl: content.gmailUrl,
        outlookUrl: content.outlookUrl,
        mailtoUrl: content.mailtoUrl,
        formattedBody: content.body,
        recipient: content.recipient,
        subject: content.subject,
      };
    }
  } catch (apiErr) {
    // If /api/send-email failed or timed out, swiftly attempt fallback
  }

  // Step 2: Direct delivery webhook via formsubmit.co with a 5-second timeout
  try {
    const webhookRes = await fetchWithTimeout(
      `https://formsubmit.co/ajax/${encodeURIComponent(content.recipient)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: content.subject,
          _replyto: payload.email,
          _template: 'table',
          _captcha: 'false',
          _autoresponse:
            payload.type === 'lifeos_access'
              ? 'Thank you for requesting LifeOS. 25KSTUDIOS has received your request and your application download link is being dispatched.'
              : 'Thank you for contacting 25KSTUDIOS. Your project brief has been received by Wangchuk.',
          Type: payload.type,
          User_Email: payload.email,
          Name: payload.name || 'N/A',
          Company: payload.company || 'N/A',
          Budget: payload.budget || 'N/A',
          Timeline: payload.timeline || 'N/A',
          Disciplines: payload.services ? payload.services.join(', ') : 'N/A',
          Details: payload.details || 'N/A',
          Dispatch_ID: dispatchId,
          Timestamp: new Date().toISOString(),
        }),
      },
      5000
    );

    if (webhookRes.ok) {
      return {
        success: true,
        autoSent: true,
        deliveryMethod: 'direct_webhook',
        message: 'MESSAGE SENT',
        dispatchId,
        gmailUrl: content.gmailUrl,
        outlookUrl: content.outlookUrl,
        mailtoUrl: content.mailtoUrl,
        formattedBody: content.body,
        recipient: content.recipient,
        subject: content.subject,
      };
    }
  } catch (clientErr) {
    // Network failure / timeout
  }

  // Step 3: Fast error response with immediate manual fallback links (no long spinners)
  return {
    success: false,
    autoSent: false,
    message: 'MESSAGE COULD NOT BE SENT',
    error: 'Unable to confirm delivery over the current network. Please try again or use direct email.',
    dispatchId,
    gmailUrl: content.gmailUrl,
    outlookUrl: content.outlookUrl,
    mailtoUrl: content.mailtoUrl,
    formattedBody: content.body,
    recipient: content.recipient,
    subject: content.subject,
  };
}

/**
 * Robust clipboard copy helper
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
}

export const sendInquiryEmail = sendEmailInquiry;

