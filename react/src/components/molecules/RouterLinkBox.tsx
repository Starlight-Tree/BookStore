import { LinkBox, LinkBoxProps, LinkOverlay } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";

type Props = LinkBoxProps & {
  to: string;
  linkDisabled?: boolean;
};

const RouterLinkBox = (props: Props) => {
  const { to, linkDisabled = false, children, ...linkBoxProps } = props;

  return (
    <LinkBox {...linkBoxProps}>
      <LinkOverlay
        as={Link}
        to={to}
        {...(linkDisabled && { as: "div", to: undefined })}
      >
        {children}
      </LinkOverlay>
    </LinkBox>
  );
};

export default RouterLinkBox;
