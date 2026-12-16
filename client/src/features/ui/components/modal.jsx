import React from "react";
import { Modal, Box, styled } from "@mui/material";

const StyledModalContainer = styled(Box)(({ theme, modalType, isCmsForm }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  borderRadius: "8px",
  transform: "translate(-50%, -50%)",
  backgroundColor: theme.palette.common.white,
  boxShadow: 24,
  padding: "1rem",
  maxHeight: "90%",
  maxWidth: modalType === "mediaStorage" ? "800px" : isCmsForm ? "1000px" : "800px",
  overflow: "auto",
  width: "90%",
  [theme.breakpoints.up("md")]: {
    width: modalType === "mediaStorage" ? "80%" : isCmsForm ? "90%" : "80%",
  },
}));

const StyledModal = styled(Modal)(({ theme }) => ({
  "& .MuiBackdrop-root": {
    background: theme.palette.gradients.modalBackdrop,
    opacity: 0.8,
    backdropFilter: "blur(4px)",
  },
}));

const ModalComponent = ({ isOpen, onToggle, children, modalType, onClose }) => {
  const isCmsForm =
    modalType === "cmsFormCreate" || modalType === "cmsFormBulkAdd" || modalType === "cmsFormBulkDelete" || modalType === "cmsFormEditMobile";
  return (
    <StyledModal
      open={isOpen}
      onClose={() => {
        onToggle();
        if (onClose) onClose();
      }}
    >
      <StyledModalContainer modalType={modalType} isCmsForm={isCmsForm}>
        {children}
      </StyledModalContainer>
    </StyledModal>
  );
};

export default ModalComponent;
