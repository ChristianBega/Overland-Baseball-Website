import { InputLabel, useTheme } from "@mui/material";
import React from "react";
import { getCommonInputStyles, getCommonLabelStyles, mergeStyles } from "./shared.styles";

const TextInputField = ({ cssProps, ...props }) => {
  const theme = useTheme();
  const inputStyles = mergeStyles(getCommonInputStyles(theme), {}, cssProps?.input);

  const labelStyles = mergeStyles(getCommonLabelStyles(theme), {}, cssProps?.label);

  return (
    <>
      <InputLabel sx={labelStyles} htmlFor={props.name}>
        {props.label}
      </InputLabel>
      <input style={inputStyles} type={props.type} id={props.name} {...props} />
    </>
  );
};

export default TextInputField;
