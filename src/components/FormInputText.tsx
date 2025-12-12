import { Dispatch, FC, InputHTMLAttributes, SetStateAction } from "react";

interface FormInputComponent extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  setValue: Dispatch<SetStateAction<string>>;
}

export const FormInputText: FC<FormInputComponent> = ({
  id,
  label,
  value,
  setValue,
}) => (
  <fieldset className="grid">
    <label className="text-[#7b7c7b]" htmlFor={id}>
      {label}
    </label>
    <input
      className="px-2 py-1 text-[#7b7c7b] border border-[#e8e9e9] focus-[#b1b2b2] hover=[#b1b2b2] outline-none rounded-lg shadow-md"
      type="text"
      name={id}
      id={id}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  </fieldset>
);
