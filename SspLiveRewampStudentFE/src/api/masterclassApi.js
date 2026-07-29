import axiosInstance, {
  publicApi,
  getStoredAccessToken,
  getStoredRefreshToken,
  getStoredStudent,
  getStoredTerms,
  saveStudentAuth,
  clearStudentAuth,
} from "./axiosInstance";

export const api = axiosInstance;

export {
  publicApi,
  getStoredAccessToken,
  getStoredRefreshToken,
  getStoredStudent,
  getStoredTerms,
  saveStudentAuth,
  clearStudentAuth,
};

const withStudentToken = () => {
  const token = getStoredAccessToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : undefined;
};

const hasTermsConditionPayload = (payload) => {
  if (!payload) return false;

  if (typeof FormData !== "undefined" && payload instanceof FormData) {
    return payload.has("terms_condition");
  }

  return Boolean(payload?.terms_condition);
};

const withTermsConditionFlag = (url, payload) => {
  if (!hasTermsConditionPayload(payload)) return url;
  return `${url}${url.includes("?") ? "&" : "?"}term_condition=true`;
};

const postWithOptionalStudentToken = (url, payload) => {
  const finalUrl = withTermsConditionFlag(url, payload);

  return getStoredAccessToken()
    ? axiosInstance.post(finalUrl, payload)
    : publicApi.post(finalUrl, payload, withStudentToken());
};

export const publicTrainerApi = {
  confirmInvite: (token) =>
    publicApi.get(
      `/api/trainers/confirm-invite/?token=${encodeURIComponent(token)}`,
    ),

  submitDetails: (payload) =>
    publicApi.post("/api/trainers/guest-details/", payload),

  apply: (payload) =>
    publicApi.post(
      withTermsConditionFlag("/api/trainers/apply/", payload),
      payload,
    ),

  acceptInvite: (token) =>
    publicApi.post("/trainers/accept-invite/", { token }),
};

export const trainerApi = {
  list: (params = {}) => api.get("/api/trainers/", { params }),
  detail: (id) => api.get(`/api/trainers/${id}/`),
  create: (payload) => api.post("/api/trainers/", payload),
  update: (id, payload) => api.put(`/api/trainers/${id}/`, payload),
  inviteGuest: (payload) => api.post("/api/trainers/invite-guest/", payload),
  applications: (params = {}) =>
    api.get("/api/trainers/applications/", { params }),
  onboardApplication: (id, payload = {}) =>
    api.post(`/api/trainers/applications/${id}/onboard/`, payload),
  rejectApplication: (id, payload = {}) =>
    api.post(`/api/trainers/applications/${id}/reject/`, payload),
  options: () => api.get("/api/trainers/options/"),
  pageDetail: (id) => api.get(`/api/trainers/${id}/page/`),
  bankDetails: (id, payload) =>
    api.post(`/api/trainers/${id}/bank-details/`, payload),
};

const postPublicInquiry = (payload) =>
  publicApi.post("/api/enquiries/create/", payload).catch((error) => {
    /*
      IMPORTANT:
      Enquiry popup should NOT hit:

        /api/enquiries/create/?term_condition=true

      because your backend gives 404 on that URL.

      So popup always hits original enquiry URL:

        /api/enquiries/create/

      If not available, fallback:

        /api/leads/

      terms_condition payload still goes in body:
        terms_condition.flow = "lead_form"
    */
    if (error?.response?.status === 404) {
      return publicApi.post("/api/leads/", payload);
    }

    throw error;
  });

export const commonApi = {
  termsConditions: (params = {}) =>
    publicApi.get("/api/common/terms-conditions/", { params }),
};

export const publicLeadApi = {
  create: postPublicInquiry,
  submit: postPublicInquiry,
  getLeadCaptureSettings: () => publicApi.get("/api/settings/lead-capture/"),
};

const cleanPaginatedUrl = (url = "") => {
  if (!url) return "";

  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}`;
  } catch (_error) {
    return url;
  }
};

export const publicSessionApi = {
  list: (params = {}) =>
    publicApi.get("/api/masterclasses/sessions/", { params }),

  listByUrl: (url) => publicApi.get(cleanPaginatedUrl(url)),

  options: () => publicApi.get("/api/masterclasses/sessions/options/"),

  detail: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/`),

  page: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/page/`),

  enroll: (id, payload) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/sessions/${id}/enroll/`,
      payload,
    ),
};

export const publicMasterclassApi = {
  list: (params = {}) => publicApi.get("/api/masterclasses/", { params }),

  detail: (id) => publicApi.get(`/api/masterclasses/${id}/`),

  enroll: (id, payload) =>
    postWithOptionalStudentToken(`/api/masterclasses/${id}/enroll/`, payload),
};

export const authApi = {
  login: (payload) => publicApi.post("/api/auth/login/", payload),

  register: (payload) =>
    publicApi.post("/api/auth/students/register/", payload),

  me: () => api.get("/api/auth/me/"),

  requestPasswordReset: (payload) =>
    publicApi.post("/api/auth/password-reset/request/", payload),

  confirmPasswordReset: (payload) =>
    publicApi.post("/api/auth/password-reset/confirm/", payload),
};

export const studentApi = {
  dashboard: () => api.get("/api/masterclasses/students/dashboard/"),

  myEnrolled: () => api.get("/api/masterclasses/students/my-enrolled/"),

  myEnrolledByMasterclass: (masterclassId) =>
    api
      .get("/api/masterclasses/students/my-enrolled/", {
        params: { masterclass_id: masterclassId },
      })
      .catch((error) => {
        /*
          Primary expected URL:
          /api/masterclasses/students/my-enrolled/?masterclass_id=4

          Fallback only if backend has custom path style:
          /api/masterclasses/students/my-enrolled/masterclass_id=4
        */
        if (error?.response?.status === 404) {
          return api.get(
            `/api/masterclasses/students/my-enrolled/masterclass_id=${encodeURIComponent(
              masterclassId,
            )}`,
          );
        }

        throw error;
      }),

  recording: (enrollmentId) =>
    api.get(`/api/masterclasses/students/recordings/${enrollmentId}/`),
};
