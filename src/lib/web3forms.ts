export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export interface Web3FormsEnquiryInput {
  name: string;
  email: string;
  phone: string;
  company?: string;
  enquiryType: string;
  packageName?: string;
  subject: string;
  message: string;
  sourcePage: string;
  preferredDepartureDate?: string;
  travellers?: number;
  botcheck?: string;
}

export interface Web3FormsSubmitResult {
  ok: boolean;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 16;
}

export async function submitWeb3Form(
  input: Web3FormsEnquiryInput
): Promise<Web3FormsSubmitResult> {
  if (input.botcheck && input.botcheck.trim().length > 0) {
    return {
      ok: true,
      message: "Thank you. Your enquiry has been received.",
    };
  }

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return {
      ok: false,
      message:
        "Enquiry service configuration is missing. Please contact us directly by email or phone.",
    };
  }

  if (!input.name.trim() || !input.email.trim() || !input.phone.trim() || !input.message.trim()) {
    return {
      ok: false,
      message: "Please complete all required fields before submitting.",
    };
  }

  if (!isValidEmail(input.email)) {
    return {
      ok: false,
      message: "Please enter a valid email address.",
    };
  }

  if (!isValidPhone(input.phone)) {
    return {
      ok: false,
      message: "Please enter a valid phone number.",
    };
  }

  const payload = {
    access_key: accessKey,
    subject: input.subject,
    from_name: "Euro Asia Group Website",
    name: input.name.trim(),
    email: input.email.trim(),
    replyto: input.email.trim(),
    phone: input.phone.trim(),
    company: input.company?.trim() || "Not provided",
    enquiry_type: input.enquiryType,
    ...(input.packageName ? { package_name: input.packageName } : {}),
    ...(input.preferredDepartureDate
      ? { preferred_departure_date: input.preferredDepartureDate }
      : {}),
    ...(input.travellers !== undefined
      ? { travellers: String(input.travellers) }
      : {}),
    message: input.message.trim(),
    source_page: input.sourcePage,
    submission_timestamp: new Date().toISOString(),
    botcheck: "",
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    let data: { success?: boolean; message?: string } = {};
    try {
      data = (await response.json()) as { success?: boolean; message?: string };
    } catch {
      return {
        ok: false,
        message: "Received an unexpected response from the enquiry service. Please try again.",
      };
    }

    if (!response.ok || !data.success) {
      return {
        ok: false,
        message:
          data.message ||
          "Unable to send your enquiry right now. Please try again or reach us directly.",
      };
    }

    return {
      ok: true,
      message:
        "Thank you. Your enquiry has been submitted and our team will respond shortly.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network error while sending your enquiry. Please check your connection and try again.",
    };
  }
}
