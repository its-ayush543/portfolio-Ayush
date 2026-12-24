import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";

export default function NotFound() {
  return (
    <main id="main" className="wrap py-28 lg:py-40">
      <Heading level={1} className="heading">
        This page doesn’t exist
      </Heading>
      <p className="mt-5 lead">
        The link may be old, or the address may have a typo.
      </p>
      <Button
        size="lg"
        variant="primary"
        className="mt-8"
        label="Go to the homepage"
        href="/"
      />
    </main>
  );
}
