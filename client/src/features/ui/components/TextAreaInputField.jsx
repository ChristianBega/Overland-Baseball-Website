import { InputLabel, useTheme } from "@mui/material";
import React from "react";
import { getCommonInputStyles, getCommonLabelStyles, getInputVariants, mergeStyles } from "./shared.styles";

const TextAreaInputField = ({ cssProps, ...props }) => {
  const theme = useTheme();
  const inputStyles = mergeStyles(
    getCommonInputStyles(theme),
    getInputVariants(theme).textarea,
    cssProps?.input
  );

  const labelStyles = mergeStyles(
    getCommonLabelStyles(theme),
    {},
    cssProps?.label
  );

  return (
    <>
      <InputLabel sx={labelStyles} htmlFor={props.name}>
        {props.label}
      </InputLabel>
      <textarea 
        style={inputStyles}
        id={props.name}
        {...props}
      />
    </>
  );
};

export default TextAreaInputField;
