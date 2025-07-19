import { lineSpinner } from "ldrs";
lineSpinner.register();

interface Props {
  color?: string;
}

const PulseLoading: React.FC<Props> = ({ color }) => {
  return (
    <l-line-spinner
      size="20"
      stroke="3"
      speed="1"
      color={color ?? "white"}
    ></l-line-spinner>
  );
};

export default PulseLoading;
