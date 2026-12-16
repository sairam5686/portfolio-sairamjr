"use client";

import {
  Blockquote,
  Heading,
  Highlight,
  InlineCode,
  Text,
} from "@/components/ui/typography";

export default function TypographyDemo() {
  return (
    <div className="w-full max-w-xl space-y-4 p-6">
      <Heading level={2} accent="underline" roughness={1.5}>
        Sketch journal
      </Heading>
      <Text variant="lead">Lead paragraph with doodle typography.</Text>
      <Text>
        Body copy with an <Highlight>inline highlight</Highlight> and{" "}
        <InlineCode>inline code</InlineCode>.
      </Text>
      <Blockquote>Ideas look better when the border wobbles.</Blockquote>
    </div>
  );
}
