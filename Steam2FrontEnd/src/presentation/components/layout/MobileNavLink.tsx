import { Link } from "react-router";

interface Props {
  text?: string;
  active?: boolean;
  to: string;
}

export const MobileNavLink = ({ text, active = false, to }: Props) => {
  return (
    <Link
      to={to}
      className={`flex items-center gap-1 px-3 py-2 rounded-md 4 
            ${
              active
                ? "bg-blue-600 text-white"
                : "text-blue-700 hover:bg-blue-400"
            }`}
    >
      <span>{text}</span>
    </Link>
  );
};
