import React from "react";
import { Helmet } from "react-helmet-async";

type Props = {
  title?: string;
  description?: string;
};

const Seo = (props: Props) => {
  const { title, description } = props;

  const defaultTitle = "オンラインストア | Starlight Books";
  const defaultDescription = "オンラインストアです。";

  return (
    <Helmet>
      <html lang="ja" />
      <title>{title ? `${title} | ${defaultTitle}` : defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
    </Helmet>
  );
};

export default Seo;
