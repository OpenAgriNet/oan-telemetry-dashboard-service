/**
 * Service Check registry: groups ext_api_calls.api_service values into services.
 *
 * To add a service, add an entry here and have the provider send
 * networkApiDetails.apiService values starting with its prefix.
 * Unlisted api_service values are still shown, grouped by the text before
 * their first "_" (e.g. "pmfby_policy_status" -> service "pmfby").
 */
const SERVICE_CHECKS = [
  {
    id: "pmkisan",
    label: "PM-KISAN",
    apiPrefix: "pmkisan_",
    apis: {
      pmkisan_send_otp: "Send OTP",
      pmkisan_verify_otp: "Verify OTP",
      pmkisan_user_details: "User Details",
      pmkisan_beneficiary_status: "Beneficiary Status",
      pmkisan_grievance_aadhaar_token: "Grievance Aadhaar Token",
      pmkisan_grievance_status: "Grievance Status",
      pmkisan_grievance_lodge: "Grievance Lodge",
    },
  },
  {
    id: "voice",
    label: "Voice",
    apiPrefix: "voice_",
    apis: {
      voice_chat_completions: "Chat Completions",
    },
  },
  // APIs are listed as they report: labels come from the apiService suffix
  // (e.g. ffs_send_otp -> "Send OTP"), so no per-API entries are needed.
  {
    id: "agristack",
    label: "AgriStack",
    apiPrefix: "agristack_",
    apis: {
      agristack_token: "Token",
      agristack_category_a: "Category A",
      agristack_category_b: "Category B",
      agristack_category_c: "Category C",
      agristack_status: "Status",
    },
    // Counted from ui_interaction_events (OE_INTERACT), shown next to tool calls.
    events: [
      {
        eventName: "agristack_connect_click",
        label: "Connect clicks",
        hint: "Times farmers connected with AgriStack",
      },
      {
        eventName: "agristack_redirect_success",
        label: "Connected",
        hint: "AgriStack callbacks received after the farmer gave consent",
      },
    ],
  },
  {
    id: "khc",
    label: "KHC",
    apiPrefix: "khc_",
    apis: {
      khc_grievance_tree: "Grievance Tree",
      khc_send_otp: "Send OTP",
      khc_verify_otp: "Verify OTP",
      khc_check_status_send_otp: "Check Status Send OTP",
      khc_check_status_verify_otp: "Check Status Verify OTP",
      khc_register_grievance: "Register Grievance",
    },
  },
  {
    id: "ffs",
    label: "FFS",
    apiPrefix: "ffs_",
    apis: {
      ffs_send_otp: "Send OTP",
      ffs_verify_otp: "Verify OTP",
      ffs_get_context: "Get Context",
      ffs_get_entitlement: "Get Entitlement",
      ffs_find_shops: "Find Shops",
      ffs_create_booking: "Create Booking",
    },
  },
];

const LABEL_ACRONYMS = new Set(["otp", "id", "api", "lgd", "khc", "ffs"]);

function findServiceForApi(apiService) {
  const api = String(apiService || "");
  const configured = SERVICE_CHECKS.find((s) => api.startsWith(s.apiPrefix));
  if (configured) return configured;

  const id = api.includes("_") ? api.slice(0, api.indexOf("_")) : api || "unknown";
  return { id, label: id.toUpperCase(), apiPrefix: `${id}_`, apis: {} };
}

function getApiLabel(service, apiService) {
  if (service.apis[apiService]) return service.apis[apiService];
  const rest = apiService.startsWith(service.apiPrefix)
    ? apiService.slice(service.apiPrefix.length)
    : apiService;
  return rest
    .split("_")
    .filter(Boolean)
    .map((w) =>
      LABEL_ACRONYMS.has(w.toLowerCase())
        ? w.toUpperCase()
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ") || apiService;
}

module.exports = { SERVICE_CHECKS, findServiceForApi, getApiLabel };
