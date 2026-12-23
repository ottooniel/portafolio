import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  code: (props) => <code className="type-mono whitespace-nowrap" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
