import type { MDXComponents } from "mdx/types";
import Fact from "@/components/Fact";

const components: MDXComponents = {
  Fact,
  code: (props) => <code className="type-mono" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
