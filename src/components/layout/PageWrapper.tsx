import type { PropsWithChildren } from 'react';

export function PageWrapper({ children }: PropsWithChildren) {
  return <main className="container-page py-10">{children}</main>;
}
