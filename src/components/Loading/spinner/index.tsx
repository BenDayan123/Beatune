import { tailspin } from "ldrs";
import { useTheme } from "../../../hooks/useTheme";
import "./style.scss";

tailspin.register();

const SpinnerLoading: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="loading-tail-container">
      <l-tailspin
        size={100}
        color={theme === "dark" ? "white" : "black"}
      ></l-tailspin>
    </div>
  );
};

export default SpinnerLoading;
