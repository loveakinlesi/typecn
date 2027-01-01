import { Text } from "@/registry/typecn/text";
import { INSTALL_COMMAND } from "@/lib/site";
import { Intro, Code } from "../shared";
export const metadata = { title: "Installation" };
export default function Installation() {
  return (
    <>
      <Intro title="Installation">
        Run the registry command in your shadcn project to install the component
        and typography tokens.
      </Intro>
      <Code value={INSTALL_COMMAND} />
      <Text as="p">
        Import Text from your configured UI directory. With the default alias,
        use this example.
      </Text>
      <Code
        value={
          'import { Text } from "@/components/ui/text";\n\nexport function Title() {\n  return <Text as="h1" variant="title-1-lg">Reading list</Text>;\n}'
        }
      />
    </>
  );
}
