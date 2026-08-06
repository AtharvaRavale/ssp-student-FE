// import axiosInstance, {
//   publicApi,
//   getStoredAccessToken,
//   getStoredRefreshToken,
//   getStoredStudent,
//   getStoredTerms,
//   saveStudentAuth,
//   clearStudentAuth,
// } from "./axiosInstance";

// export const api = axiosInstance;

// export {
//   publicApi,
//   getStoredAccessToken,
//   getStoredRefreshToken,
//   getStoredStudent,
//   getStoredTerms,
//   saveStudentAuth,
//   clearStudentAuth,
// };

// const withStudentToken = () => {
//   const token = getStoredAccessToken();
//   return token ? { headers: { Authorization: `Bearer ${token}` } } : undefined;
// };

// const hasTermsConditionPayload = (payload) => {
//   if (!payload) return false;

//   if (typeof FormData !== "undefined" && payload instanceof FormData) {
//     return payload.has("terms_condition");
//   }

//   return Boolean(payload?.terms_condition);
// };

// const withTermsConditionFlag = (url, payload) => {
//   if (!hasTermsConditionPayload(payload)) return url;
//   return `${url}${url.includes("?") ? "&" : "?"}term_condition=true`;
// };

// const postWithOptionalStudentToken = (url, payload) => {
//   const finalUrl = withTermsConditionFlag(url, payload);

//   return getStoredAccessToken()
//     ? axiosInstance.post(finalUrl, payload)
//     : publicApi.post(finalUrl, payload, withStudentToken());
// };

// export const publicTrainerApi = {
//   confirmInvite: (token) =>
//     publicApi.get(
//       `/api/trainers/confirm-invite/?token=${encodeURIComponent(token)}`,
//     ),

//   submitDetails: (payload) =>
//     publicApi.post("/api/trainers/guest-details/", payload),

//   apply: (payload) =>
//     publicApi.post(
//       withTermsConditionFlag("/api/trainers/apply/", payload),
//       payload,
//     ),

//   acceptInvite: (token) =>
//     publicApi.post("/trainers/accept-invite/", { token }),
// };

// export const trainerApi = {
//   list: (params = {}) => api.get("/api/trainers/", { params }),
//   detail: (id) => api.get(`/api/trainers/${id}/`),
//   create: (payload) => api.post("/api/trainers/", payload),
//   update: (id, payload) => api.put(`/api/trainers/${id}/`, payload),
//   inviteGuest: (payload) => api.post("/api/trainers/invite-guest/", payload),
//   applications: (params = {}) =>
//     api.get("/api/trainers/applications/", { params }),
//   onboardApplication: (id, payload = {}) =>
//     api.post(`/api/trainers/applications/${id}/onboard/`, payload),
//   rejectApplication: (id, payload = {}) =>
//     api.post(`/api/trainers/applications/${id}/reject/`, payload),
//   options: () => api.get("/api/trainers/options/"),
//   pageDetail: (id) => api.get(`/api/trainers/${id}/page/`),
//   bankDetails: (id, payload) =>
//     api.post(`/api/trainers/${id}/bank-details/`, payload),
// };

// const postPublicInquiry = (payload) =>
//   publicApi.post("/api/enquiries/create/", payload).catch((error) => {
//     /*
//       IMPORTANT:
//       Enquiry popup should NOT hit:

//         /api/enquiries/create/?term_condition=true

//       because your backend gives 404 on that URL.

//       So popup always hits original enquiry URL:

//         /api/enquiries/create/

//       If not available, fallback:

//         /api/leads/

//       terms_condition payload still goes in body:
//         terms_condition.flow = "lead_form"
//     */
//     if (error?.response?.status === 404) {
//       return publicApi.post("/api/leads/", payload);
//     }

//     throw error;
//   });

// export const commonApi = {
//   termsConditions: (params = {}) =>
//     publicApi.get("/api/common/terms-conditions/", { params }),
// };

// export const publicLeadApi = {
//   create: postPublicInquiry,
//   submit: postPublicInquiry,
//   getLeadCaptureSettings: () => publicApi.get("/api/settings/lead-capture/"),
// };

// const cleanPaginatedUrl = (url = "") => {
//   if (!url) return "";

//   try {
//     const parsed = new URL(url);
//     return `${parsed.pathname}${parsed.search}`;
//   } catch (_error) {
//     return url;
//   }
// };

// export const publicSessionApi = {
//   list: (params = {}) =>
//     publicApi.get("/api/masterclasses/sessions/", { params }),

//   listByUrl: (url) => publicApi.get(cleanPaginatedUrl(url)),

//   options: () => publicApi.get("/api/masterclasses/sessions/options/"),

//   detail: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/`),

//   page: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/page/`),

//   enroll: (id, payload) =>
//     postWithOptionalStudentToken(
//       `/api/masterclasses/sessions/${id}/enroll/`,
//       payload,
//     ),
// };

// export const publicMasterclassApi = {
//   list: (params = {}) => publicApi.get("/api/masterclasses/", { params }),

//   detail: (id) => publicApi.get(`/api/masterclasses/${id}/`),

//   enroll: (id, payload) =>
//     postWithOptionalStudentToken(`/api/masterclasses/${id}/enroll/`, payload),
// };

// export const authApi = {
//   login: (payload) => publicApi.post("/api/auth/login/", payload),

//   register: (payload) =>
//     publicApi.post("/api/auth/students/register/", payload),

//   me: () => api.get("/api/auth/me/"),

//   requestPasswordReset: (payload) =>
//     publicApi.post("/api/auth/password-reset/request/", payload),

//   confirmPasswordReset: (payload) =>
//     publicApi.post("/api/auth/password-reset/confirm/", payload),
// };

// export const studentApi = {
//   dashboard: () => api.get("/api/masterclasses/students/dashboard/"),

//   myEnrolled: () => api.get("/api/masterclasses/students/my-enrolled/"),

//   myEnrolledByMasterclass: (masterclassId) =>
//     api
//       .get("/api/masterclasses/students/my-enrolled/", {
//         params: { masterclass_id: masterclassId },
//       })
//       .catch((error) => {
//         /*
//           Primary expected URL:
//           /api/masterclasses/students/my-enrolled/?masterclass_id=4

//           Fallback only if backend has custom path style:
//           /api/masterclasses/students/my-enrolled/masterclass_id=4
//         */
//         if (error?.response?.status === 404) {
//           return api.get(
//             `/api/masterclasses/students/my-enrolled/masterclass_id=${encodeURIComponent(
//               masterclassId,
//             )}`,
//           );
//         }

//         throw error;
//       }),

//   recording: (enrollmentId) =>
//     api.get(`/api/masterclasses/students/recordings/${enrollmentId}/`),
// };
// import axiosInstance, {
//   publicApi,
//   getStoredAccessToken,
//   getStoredRefreshToken,
//   getStoredStudent,
//   getStoredTerms,
//   saveStudentAuth,
//   clearStudentAuth,
// } from "./axiosInstance";

// export const api = axiosInstance;

// export {
//   publicApi,
//   getStoredAccessToken,
//   getStoredRefreshToken,
//   getStoredStudent,
//   getStoredTerms,
//   saveStudentAuth,
//   clearStudentAuth,
// };

// const withStudentToken = () => {
//   const token = getStoredAccessToken();
//   return token ? { headers: { Authorization: `Bearer ${token}` } } : undefined;
// };

// const hasTermsConditionPayload = (payload) => {
//   if (!payload) return false;

//   if (typeof FormData !== "undefined" && payload instanceof FormData) {
//     return payload.has("terms_condition");
//   }

//   return Boolean(payload?.terms_condition);
// };

// const withTermsConditionFlag = (url, payload) => {
//   if (!hasTermsConditionPayload(payload)) return url;
//   return `${url}${url.includes("?") ? "&" : "?"}term_condition=true`;
// };

// const postWithOptionalStudentToken = (url, payload) => {
//   const finalUrl = withTermsConditionFlag(url, payload);

//   return getStoredAccessToken()
//     ? axiosInstance.post(finalUrl, payload)
//     : publicApi.post(finalUrl, payload, withStudentToken());
// };

// export const publicTrainerApi = {
//   confirmInvite: (token) =>
//     publicApi.get(
//       `/api/trainers/confirm-invite/?token=${encodeURIComponent(token)}`,
//     ),

//   submitDetails: (payload) =>
//     publicApi.post("/api/trainers/guest-details/", payload),

//   apply: (payload) =>
//     publicApi.post(
//       withTermsConditionFlag("/api/trainers/apply/", payload),
//       payload,
//     ),

//   acceptInvite: (token) =>
//     publicApi.post("/trainers/accept-invite/", { token }),
// };

// export const trainerApi = {
//   list: (params = {}) => api.get("/api/trainers/", { params }),
//   detail: (id) => api.get(`/api/trainers/${id}/`),
//   create: (payload) => api.post("/api/trainers/", payload),
//   update: (id, payload) => api.put(`/api/trainers/${id}/`, payload),
//   inviteGuest: (payload) => api.post("/api/trainers/invite-guest/", payload),
//   applications: (params = {}) =>
//     api.get("/api/trainers/applications/", { params }),
//   onboardApplication: (id, payload = {}) =>
//     api.post(`/api/trainers/applications/${id}/onboard/`, payload),
//   rejectApplication: (id, payload = {}) =>
//     api.post(`/api/trainers/applications/${id}/reject/`, payload),
//   options: () => api.get("/api/trainers/options/"),
//   pageDetail: (id) => api.get(`/api/trainers/${id}/page/`),
//   bankDetails: (id, payload) =>
//     api.post(`/api/trainers/${id}/bank-details/`, payload),
// };

// const postPublicInquiry = (payload) =>
//   publicApi.post("/api/enquiries/create/", payload).catch((error) => {
//     /*
//       IMPORTANT:
//       Enquiry popup should NOT hit:

//         /api/enquiries/create/?term_condition=true

//       because your backend gives 404 on that URL.

//       So popup always hits original enquiry URL:

//         /api/enquiries/create/

//       If not available, fallback:

//         /api/leads/

//       terms_condition payload still goes in body:
//         terms_condition.flow = "lead_form"
//     */
//     if (error?.response?.status === 404) {
//       return publicApi.post("/api/leads/", payload);
//     }

//     throw error;
//   });

// export const commonApi = {
//   termsConditions: (params = {}) =>
//     publicApi.get("/api/common/terms-conditions/", { params }),
// };

// export const publicLeadApi = {
//   create: postPublicInquiry,
//   submit: postPublicInquiry,
//   getLeadCaptureSettings: () => publicApi.get("/api/settings/lead-capture/"),
// };

// const cleanPaginatedUrl = (url = "") => {
//   if (!url) return "";

//   try {
//     const parsed = new URL(url);
//     return `${parsed.pathname}${parsed.search}`;
//   } catch (_error) {
//     return url;
//   }
// };

// export const publicSessionApi = {
//   list: (params = {}) =>
//     publicApi.get("/api/masterclasses/sessions/", { params }),

//   listByUrl: (url) => publicApi.get(cleanPaginatedUrl(url)),

//   options: () => publicApi.get("/api/masterclasses/sessions/options/"),

//   detail: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/`),

//   page: (id) => publicApi.get(`/api/masterclasses/sessions/${id}/page/`),

//   enroll: (id, payload) =>
//     postWithOptionalStudentToken(
//       `/api/masterclasses/sessions/${id}/enroll/`,
//       payload,
//     ),
// };

// export const publicMasterclassApi = {
//   list: (params = {}) => publicApi.get("/api/masterclasses/", { params }),

//   detail: (id) => publicApi.get(`/api/masterclasses/${id}/`),

//   enroll: (id, payload) =>
//     postWithOptionalStudentToken(`/api/masterclasses/${id}/enroll/`, payload),
// };

// export const authApi = {
//   login: (payload) => publicApi.post("/api/auth/login/", payload),

//   register: (payload) =>
//     publicApi.post("/api/auth/students/register/", payload),

//   me: () => api.get("/api/auth/me/"),

//   requestPasswordReset: (payload) =>
//     publicApi.post("/api/auth/password-reset/request/", payload),

//   confirmPasswordReset: (payload) =>
//     publicApi.post("/api/auth/password-reset/confirm/", payload),
// };

// export const studentApi = {
//   dashboard: () => api.get("/api/masterclasses/students/dashboard/"),

//   myEnrolled: () => api.get("/api/masterclasses/students/my-enrolled/"),

//   myEnrolledByMasterclass: (masterclassId) =>
//     api
//       .get("/api/masterclasses/students/my-enrolled/", {
//         params: { masterclass_id: masterclassId },
//       })
//       .catch((error) => {
//         /*
//           Primary expected URL:
//           /api/masterclasses/students/my-enrolled/?masterclass_id=4

//           Fallback only if backend has custom path style:
//           /api/masterclasses/students/my-enrolled/masterclass_id=4
//         */
//         if (error?.response?.status === 404) {
//           return api.get(
//             `/api/masterclasses/students/my-enrolled/masterclass_id=${encodeURIComponent(
//               masterclassId,
//             )}`,
//           );
//         }

//         throw error;
//       }),

//   recording: (enrollmentId) =>
//     api.get(`/api/masterclasses/students/recordings/${enrollmentId}/`),
// };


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

// ============================================================
// SHARED REQUEST HELPERS
// ============================================================

const withStudentToken = () => {
  const token =
    getStoredAccessToken();

  return token
    ? {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    : undefined;
};

const cleanParams = (
  params = {},
) =>
  Object.fromEntries(
    Object.entries(
      params,
    ).filter(
      ([
        _key,
        value,
      ]) =>
        value !== undefined &&
        value !== null &&
        value !== "",
    ),
  );

const hasTermsConditionPayload = (
  payload,
) => {
  if (!payload) {
    return false;
  }

  if (
    typeof FormData !==
      "undefined" &&
    payload instanceof
      FormData
  ) {
    return payload.has(
      "terms_condition",
    );
  }

  return Boolean(
    payload?.terms_condition,
  );
};

const withTermsConditionFlag = (
  url,
  payload,
) => {
  if (
    !hasTermsConditionPayload(
      payload,
    )
  ) {
    return url;
  }

  return `${url}${
    url.includes("?")
      ? "&"
      : "?"
  }term_condition=true`;
};

const getWithOptionalStudentToken = (
  url,
  config = {},
) => {
  if (
    getStoredAccessToken()
  ) {
    return axiosInstance.get(
      url,
      config,
    );
  }

  return publicApi.get(
    url,
    config,
  );
};

const postWithOptionalStudentToken = (
  url,
  payload,
  config = {},
) => {
  const finalUrl =
    withTermsConditionFlag(
      url,
      payload,
    );

  if (
    getStoredAccessToken()
  ) {
    return axiosInstance.post(
      finalUrl,
      payload,
      config,
    );
  }

  return publicApi.post(
    finalUrl,
    payload,
    {
      ...config,
      ...(withStudentToken() ||
        {}),
    },
  );
};

const cleanPaginatedUrl = (
  url = "",
) => {
  if (!url) {
    return "";
  }

  try {
    const parsed =
      new URL(
        url,
        window.location.origin,
      );

    return `${parsed.pathname}${parsed.search}`;
  } catch (_error) {
    return url;
  }
};

// ============================================================
// FILE DOWNLOAD HELPERS
// ============================================================

const decodeFilename = (
  value,
) => {
  if (!value) {
    return "";
  }

  try {
    return decodeURIComponent(
      value,
    );
  } catch (_error) {
    return value;
  }
};

export const getDownloadFilename = (
  response,
  fallbackFilename = "download",
) => {
  const disposition =
    response?.headers?.[
      "content-disposition"
    ] ||
    response?.headers?.[
      "Content-Disposition"
    ] ||
    "";

  const utf8Match =
    disposition.match(
      /filename\*\s*=\s*UTF-8''([^;]+)/i,
    );

  if (utf8Match?.[1]) {
    return decodeFilename(
      utf8Match[1]
        .trim()
        .replace(
          /^["']|["']$/g,
          "",
        ),
    );
  }

  const normalMatch =
    disposition.match(
      /filename\s*=\s*"?([^";]+)"?/i,
    );

  if (normalMatch?.[1]) {
    return normalMatch[1]
      .trim()
      .replace(
        /^["']|["']$/g,
        "",
      );
  }

  return fallbackFilename;
};

export const saveBlobResponse = (
  response,
  fallbackFilename = "download",
) => {
  const responseData =
    response?.data;

  const blob =
    responseData instanceof Blob
      ? responseData
      : new Blob(
          [
            responseData ??
              "",
          ],
          {
            type:
              response
                ?.headers?.[
                "content-type"
              ] ||
              "application/octet-stream",
          },
        );

  const filename =
    getDownloadFilename(
      response,
      fallbackFilename,
    );

  const objectUrl =
    window.URL.createObjectURL(
      blob,
    );

  const link =
    document.createElement(
      "a",
    );

  link.href =
    objectUrl;

  link.download =
    filename;

  link.style.display =
    "none";

  document.body.appendChild(
    link,
  );

  link.click();

  link.remove();

  window.setTimeout(
    () => {
      window.URL.revokeObjectURL(
        objectUrl,
      );
    },
    1000,
  );

  return filename;
};

// ============================================================
// PUBLIC TRAINER APIs
// ============================================================

export const publicTrainerApi = {
  confirmInvite: (
    token,
  ) =>
    publicApi.get(
      `/api/trainers/confirm-invite/?token=${encodeURIComponent(
        token,
      )}`,
    ),

  submitDetails: (
    payload,
  ) =>
    publicApi.post(
      "/api/trainers/guest-details/",
      payload,
    ),

  apply: (
    payload,
  ) =>
    publicApi.post(
      withTermsConditionFlag(
        "/api/trainers/apply/",
        payload,
      ),
      payload,
    ),

  acceptInvite: (
    token,
  ) =>
    publicApi.post(
      "/trainers/accept-invite/",
      {
        token,
      },
    ),
};

export const trainerApi = {
  list: (
    params = {},
  ) =>
    api.get(
      "/api/trainers/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  detail: (
    id,
  ) =>
    api.get(
      `/api/trainers/${encodeURIComponent(
        String(id),
      )}/`,
    ),

  create: (
    payload,
  ) =>
    api.post(
      "/api/trainers/",
      payload,
    ),

  update: (
    id,
    payload,
  ) =>
    api.put(
      `/api/trainers/${encodeURIComponent(
        String(id),
      )}/`,
      payload,
    ),

  inviteGuest: (
    payload,
  ) =>
    api.post(
      "/api/trainers/invite-guest/",
      payload,
    ),

  applications: (
    params = {},
  ) =>
    api.get(
      "/api/trainers/applications/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  onboardApplication: (
    id,
    payload = {},
  ) =>
    api.post(
      `/api/trainers/applications/${encodeURIComponent(
        String(id),
      )}/onboard/`,
      payload,
    ),

  rejectApplication: (
    id,
    payload = {},
  ) =>
    api.post(
      `/api/trainers/applications/${encodeURIComponent(
        String(id),
      )}/reject/`,
      payload,
    ),

  options: () =>
    api.get(
      "/api/trainers/options/",
    ),

  pageDetail: (
    id,
  ) =>
    api.get(
      `/api/trainers/${encodeURIComponent(
        String(id),
      )}/page/`,
    ),

  bankDetails: (
    id,
    payload,
  ) =>
    api.post(
      `/api/trainers/${encodeURIComponent(
        String(id),
      )}/bank-details/`,
      payload,
    ),
};

// ============================================================
// PUBLIC ENQUIRY / LEAD APIs
// ============================================================

const postPublicInquiry = (
  payload,
) =>
  publicApi
    .post(
      "/api/enquiries/create/",
      payload,
    )
    .catch(
      (error) => {
        /*
          Enquiry popup must not append:

          ?term_condition=true

          because that endpoint does not
          exist in the current backend.
        */

        if (
          error?.response
            ?.status === 404
        ) {
          return publicApi.post(
            "/api/leads/",
            payload,
          );
        }

        throw error;
      },
    );

export const commonApi = {
  termsConditions: (
    params = {},
  ) =>
    publicApi.get(
      "/api/common/terms-conditions/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),
};

export const publicLeadApi = {
  create:
    postPublicInquiry,

  submit:
    postPublicInquiry,

  getLeadCaptureSettings:
    () =>
      publicApi.get(
        "/api/settings/lead-capture/",
      ),
};

// ============================================================
// PUBLIC SESSIONS
// ============================================================

export const publicSessionApi = {
  list: (
    params = {},
  ) =>
    publicApi.get(
      "/api/masterclasses/sessions/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  listByUrl: (
    url,
  ) =>
    publicApi.get(
      cleanPaginatedUrl(
        url,
      ),
    ),

  options: () =>
    publicApi.get(
      "/api/masterclasses/sessions/options/",
    ),

  detail: (
    id,
  ) =>
    publicApi.get(
      `/api/masterclasses/sessions/${encodeURIComponent(
        String(id),
      )}/`,
    ),

  page: (
    id,
  ) =>
    publicApi.get(
      `/api/masterclasses/sessions/${encodeURIComponent(
        String(id),
      )}/page/`,
    ),

  enroll: (
    id,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/sessions/${encodeURIComponent(
        String(id),
      )}/enroll/`,
      payload,
    ),
};

// ============================================================
// LEGACY PUBLIC MASTERCLASSES
// ============================================================

export const publicMasterclassApi = {
  list: (
    params = {},
  ) =>
    publicApi.get(
      "/api/masterclasses/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  detail: (
    id,
  ) =>
    publicApi.get(
      `/api/masterclasses/${encodeURIComponent(
        String(id),
      )}/`,
    ),

  enroll: (
    id,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/${encodeURIComponent(
        String(id),
      )}/enroll/`,
      payload,
    ),
};

// ============================================================
// PUBLIC COURSES
// ============================================================

export const publicCourseApi = {
  list: (
    params = {},
  ) =>
    getWithOptionalStudentToken(
      "/api/masterclasses/courses/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  listByUrl: (
    url,
  ) => {
    const finalUrl =
      cleanPaginatedUrl(
        url,
      );

    if (!finalUrl) {
      return Promise.reject(
        new Error(
          "Course list URL is required.",
        ),
      );
    }

    return getWithOptionalStudentToken(
      finalUrl,
    );
  },

  options: () =>
    publicApi.get(
      "/api/masterclasses/courses/options/",
    ),

  detail: (
    slugOrId,
  ) =>
    getWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          slugOrId,
        ),
      )}/`,
    ),

  get: (
    slugOrId,
  ) =>
    getWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          slugOrId,
        ),
      )}/`,
    ),

  submitInterest: (
    courseId,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          courseId,
        ),
      )}/interest/`,
      payload,
    ),

  interest: (
    courseId,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          courseId,
        ),
      )}/interest/`,
      payload,
    ),

  submitEnrollment: (
    courseId,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          courseId,
        ),
      )}/enroll/`,
      payload,
    ),

  enroll: (
    courseId,
    payload,
  ) =>
    postWithOptionalStudentToken(
      `/api/masterclasses/courses/${encodeURIComponent(
        String(
          courseId,
        ),
      )}/enroll/`,
      payload,
    ),
};

// ============================================================
// STUDENT COURSE APIs
// ============================================================

export const studentCourseApi = {
  list: (
    params = {},
  ) =>
    api.get(
      "/api/masterclasses/students/my-courses/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  myCourses: (
    params = {},
  ) =>
    api.get(
      "/api/masterclasses/students/my-courses/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  detail: (
    enrollmentId,
  ) =>
    api.get(
      `/api/masterclasses/students/my-courses/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/`,
    ),

  get: (
    enrollmentId,
  ) =>
    api.get(
      `/api/masterclasses/students/my-courses/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/`,
    ),

  enrollment: (
    enrollmentId,
  ) =>
    api.get(
      `/api/masterclasses/students/my-courses/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/`,
    ),

  submitPaymentProof: (
    enrollmentId,
    payload,
  ) =>
    api.post(
      `/api/masterclasses/students/course-enrollments/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/payment-submissions/`,
      payload,
    ),

  submitPayment: (
    enrollmentId,
    payload,
  ) =>
    api.post(
      `/api/masterclasses/students/course-enrollments/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/payment-submissions/`,
      payload,
    ),

  learning: (
    enrollmentId,
  ) =>
    api.get(
      `/api/masterclasses/students/my-courses/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/learning/`,
    ),

  downloadContent: (
    contentId,
  ) =>
    api.get(
      `/api/masterclasses/students/course-content/${encodeURIComponent(
        String(
          contentId,
        ),
      )}/download/`,
      {
        responseType:
          "blob",
      },
    ),

  downloadPaymentProof: (
    paymentSubmissionId,
  ) =>
    api.get(
      `/api/masterclasses/students/course-payment-proofs/${encodeURIComponent(
        String(
          paymentSubmissionId,
        ),
      )}/download/`,
      {
        responseType:
          "blob",
      },
    ),

  paymentHistory: (
    params = {},
  ) =>
    api.get(
      "/api/masterclasses/students/payment-history/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),
};

// ============================================================
// AUTH APIs
// ============================================================

export const authApi = {
  login: (
    payload,
  ) =>
    publicApi.post(
      "/api/auth/login/",
      payload,
    ),

  register: (
    payload,
  ) =>
    publicApi.post(
      "/api/auth/students/register/",
      payload,
    ),

  me: () =>
    api.get(
      "/api/auth/me/",
    ),

  requestPasswordReset:
    (
      payload,
    ) =>
      publicApi.post(
        "/api/auth/password-reset/request/",
        payload,
      ),

  confirmPasswordReset:
    (
      payload,
    ) =>
      publicApi.post(
        "/api/auth/password-reset/confirm/",
        payload,
      ),
};

// ============================================================
// STUDENT SESSION + COURSE APIs
// ============================================================

export const studentApi = {
  dashboard: () =>
    api.get(
      "/api/masterclasses/students/dashboard/",
    ),

  myEnrolled: (
    params = {},
  ) =>
    api.get(
      "/api/masterclasses/students/my-enrolled/",
      {
        params:
          cleanParams(
            params,
          ),
      },
    ),

  myEnrolledByMasterclass:
    (
      masterclassId,
    ) =>
      api
        .get(
          "/api/masterclasses/students/my-enrolled/",
          {
            params: {
              masterclass_id:
                masterclassId,
            },
          },
        )
        .catch(
          (error) => {
            /*
              Primary expected URL:

              /api/masterclasses/students/my-enrolled/?masterclass_id=4

              Fallback for custom path style:

              /api/masterclasses/students/my-enrolled/masterclass_id=4
            */

            if (
              error?.response
                ?.status ===
              404
            ) {
              return api.get(
                `/api/masterclasses/students/my-enrolled/masterclass_id=${encodeURIComponent(
                  String(
                    masterclassId,
                  ),
                )}`,
              );
            }

            throw error;
          },
        ),

  recording: (
    enrollmentId,
  ) =>
    api.get(
      `/api/masterclasses/students/recordings/${encodeURIComponent(
        String(
          enrollmentId,
        ),
      )}/`,
    ),

  myCourses: (
    params = {},
  ) =>
    studentCourseApi.list(
      params,
    ),

  paymentHistory: (
    params = {},
  ) =>
    studentCourseApi.paymentHistory(
      params,
    ),

  courseEnrollment: (
    enrollmentId,
  ) =>
    studentCourseApi.detail(
      enrollmentId,
    ),

  courseLearning: (
    enrollmentId,
  ) =>
    studentCourseApi.learning(
      enrollmentId,
    ),

  submitCoursePaymentProof:
    (
      enrollmentId,
      payload,
    ) =>
      studentCourseApi.submitPaymentProof(
        enrollmentId,
        payload,
      ),
};