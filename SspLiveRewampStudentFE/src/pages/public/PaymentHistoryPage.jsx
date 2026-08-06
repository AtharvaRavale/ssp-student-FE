import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  routeForPage,
} from "./home/sessionUtils.js";

import {
  Theme4,
} from "./home/Theme4.jsx";

const PAYMENT_HISTORY_ROUTES = {
  ...routeForPage,
  "payment-history": "/student/payment-history",
};

export default function PaymentHistoryPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const setPage = (nextPage) => {
    navigate(PAYMENT_HISTORY_ROUTES[nextPage] || "/");
  };

  return (
    <Theme4
      page="payment-history"
      setPage={setPage}
      location={location}
    />
  );
}

export {
  PaymentHistoryPage,
};
