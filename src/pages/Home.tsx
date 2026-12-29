import { useLang, usePageMeta } from '../i18n';
import { Hero } from '../sections/Hero';
import { Audience } from '../sections/Audience';
import { Gallery } from '../sections/Gallery';
import { Fintech } from '../sections/Fintech';
import { How } from '../sections/How';
import { Closing } from '../sections/Closing';

export function Home() {
  const { t } = useLang();
  usePageMeta(t.meta.home);
  return (
    <>
      <Hero />
      <Audience />
      <Gallery />
      <Fintech />
      <How />
      <Closing />
    </>
  );
}
