import { TextField } from "@mui/material";
export default function FormField({
  name,
  label,
  value,
  onChange,
  error,
  ...props
}) {
  return (
    <TextField
      id={`order-${name}`}
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || " "}
      {...props}
    />
  );
}
