import { Layout } from "../layout.tsx";

type Props = { title: string; description: string };

export function ErrorPage({ title, description }: Props) {
  return (
    <Layout title={title} description={description} noindex>
      <h1>{title}</h1>
      <p>{description}</p>
    </Layout>
  );
}
