import { Link } from "react-router";

const TEXT_STYLES = {
  dark: "text-slate-900",
  light: "text-white",
};

const BrandLogo = ({
  to = "/",
  textVariant = "dark",
  textClassName = "text-base font-medium",
  iconClassName = "h-6 w-auto",
  className = "",
}) => {
  const isLightText = textVariant === "light";
  const logoSrc = isLightText
    ? "/light peernote logo.svg"
    : "/dark peernote logo.svg";

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 w-fit ${className}`.trim()}
    >
      <img src={logoSrc} alt="PeerNote" className={iconClassName} />
      <span
        className={`${textClassName} ${
          TEXT_STYLES[textVariant] || TEXT_STYLES.dark
        }`}
      >
        PeerNote
      </span>
    </Link>
  );
};

export default BrandLogo;
