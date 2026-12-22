import { Card, Stack, Text, Button, Flex } from '@sanity/ui';

/**
 * Shows the live page for a project in an iframe. Pages are statically generated, so a project appears here
 * once it has been PUBLISHED and the site rebuild (triggered by the webhook, ~1 min) has finished.
 */
export function Preview(props: any) {
  const slug = props.document?.displayed?.slug?.current;
  const base = process.env.SANITY_STUDIO_PREVIEW_URL;
  if (!base || !slug) {
    return <Card padding={5}><Text>Set SANITY_STUDIO_PREVIEW_URL and give the project a slug to enable preview.</Text></Card>;
  }
  const url = `${base}/en/projects/${slug}/`;
  return (
    <Stack space={3} style={{ height: '100%' }}>
      <Card padding={3} tone="transparent">
        <Flex align="center" justify="space-between" gap={3}>
          <Text size={1}>Live page — reflects the last published version.</Text>
          <Button as="a" href={url} target="_blank" rel="noopener" text="Open in new tab" mode="ghost" fontSize={1} />
        </Flex>
      </Card>
      <iframe src={url} title="Preview" style={{ width: '100%', flex: 1, minHeight: '80vh', border: 0 }} />
    </Stack>
  );
}
