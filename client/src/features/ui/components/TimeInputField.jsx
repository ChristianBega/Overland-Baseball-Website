import { InputLabel, useTheme } from "@mui/material";
import React from "react";
import { getCommonInputStyles, getCommonLabelStyles, getInputVariants, mergeStyles } from "./shared.styles";

const TimeInputField = ({ cssProps, ...props }) => {
  const theme = useTheme();
  const inputStyles = mergeStyles(
    getCommonInputStyles(theme),
    getInputVariants(theme).time,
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
      <input 
        style={inputStyles}
        type="time"
        id={props.name}
        {...props}
      />
    </>
  );
};

export default TimeInputField;
