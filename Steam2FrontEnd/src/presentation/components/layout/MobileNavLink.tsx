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
      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium border-b-2 transition-colors
                ${
                  active
                    ? "text-white border-sky-400"
                    : "text-gray-300 border-transparent hover:text-white"
                }`}
    >
      <span>{text}</span>
    </Link>
  );
};
