import { QuestionOutlineIcon } from "@chakra-ui/icons";
import { Link } from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import StyledIconButton from "./StyledIconButton";

const GuideLinkIconButton = () => {
  return (
    <Link as={RouterLink} to="/guide">
      <StyledIconButton
        aria-label="お買い物ガイド"
        icon={<QuestionOutlineIcon />}
      />
    </Link>
  );
};

export default GuideLinkIconButton;
