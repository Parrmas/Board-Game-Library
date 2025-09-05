declare module "react-xml-parser" {
  interface XMLNode {
    name: string;
    value?: string;
    attributes: Record<string, string>;
    children: XMLNode[];
  }

  export default class XMLParser {
    parseFromString(xml: string): XMLNode;
  }
}
