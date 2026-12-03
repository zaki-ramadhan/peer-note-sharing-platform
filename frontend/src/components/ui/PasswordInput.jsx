import { useState } from "react";
import { EyeIcon, EyeClosedIcon } from "@solar-icons/react/linear";

const PasswordInput = ({
  label,
  name,
  placeholder = "Masukkan kata sandi",
  value,
  onChange,
  required = false,
  className = "",
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      {label && (
        <label className="block text-base font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`block w-full rounded-sm border border-slate-300 bg-white px-3 py-2 pr-10 text-base text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 ${className}`.trim()}
          required={required}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          aria-label={`Tampilkan ${label ? label.toLowerCase() : "kata sandi"}`}
        >
          {visible ? (
            <EyeClosedIcon className="h-4 w-4" />
          ) : (
            <EyeIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;

