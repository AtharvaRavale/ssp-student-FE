import { useLocation, useNavigate, useParams } from "react-router-dom";
import { routeForPage } from "./sessionUtils.js";
import { Theme4 } from "./Theme4.jsx";

export default function CrystalPageShell({ page = "home" }) {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const detailId = params.id;

  const setPage = (nextPage) => {
    const nextRoute = routeForPage[nextPage] || "/";
    navigate(nextRoute);
  };

  return (
    <Theme4
      page={page}
      setPage={setPage}
      detailId={detailId}
      location={location}
    />
  );
}
