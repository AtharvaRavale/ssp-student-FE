# Changes Applied

- Dynamic project logic, API calls, routes and components preserved.
- StaticFE exact palette applied across public and admin screens.
- Public pages show only public content; no visible login/admin link.
- Admin remains accessible through `/login` and protected routes.
- Styling remains centralized in `src/styles.css`; no inline CSS added.

## Public inquiry popup added
- Added `src/components/InquiryPopup.jsx`.
- Popup appears only for unauthorized/public visitors.
- It appears shortly after website visit and repeats every 1 minute if closed.
- Once the visitor submits the form, popup is hidden permanently for that browser using localStorage.
- Authorized users with existing auth storage (`mc_access`, `mc_refresh`, or `mc_user`) do not see the popup.
- Styling is added in the single global `src/styles.css` file.
- Optional backend submit endpoint can be enabled using `VITE_PUBLIC_INQUIRY_ENDPOINT` in `.env`.
